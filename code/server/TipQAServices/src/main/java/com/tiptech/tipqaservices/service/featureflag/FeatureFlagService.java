package com.tiptech.tipqaservices.service.featureflag;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.event.ContextRefreshedEvent;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.io.InputStream;
import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.time.Instant;
import java.util.HashMap;
import java.util.Map;
import java.util.Properties;

/**
 *
 *  Deployment modes (auto-detected from {@code featureflag.uri}):
 *  - Cloud / SST mode — {@code featureflag.uri} is set: flags are read from SST as
 *  described below (token + cached snapshot + live fallback).
 *  - On-prem / local mode — {@code featureflag.uri} is blank: SST is never contacted.
 *  Flag values are read from {@code featureflag.properties} on the classpath
 *  ({@code WEB-INF/classes}); a flag absent from that file falls back to the caller's
 *  default. No token, no HTTP, no scheduled refresh.
 *
 *
 * Caching (SST mode): all flags for this deployment are fetched once via
 * {@code /flag-evaluation/variations/all} into an in-memory snapshot, refreshed on a
 * background schedule and warmed on startup (mirrors OAuthTokenService's token cache +
 * ApqBackgroundTaskExecutor's {@code @Scheduled} refresh). Reads serve from the snapshot;
 * on a miss (snapshot not yet loaded, refresh failing, or a key not present) they fall
 * back to a live single-flag evaluation, so results stay correct even before/without a
 * snapshot. Never throws — returns the caller's default on any failure.
 *
 * Token handling: a single client-credentials token is cached and refreshed ~30s before expiry.
 *
 * Spring note: singleton; configuration injected from system.properties via the existing
 * PropertyPlaceholderConfigurer.
 */
@Service("featureFlagService")
public class FeatureFlagService {

    private static final Logger logger = LogManager.getLogger(FeatureFlagService.class);

    @Value("${featureflag.uri:}")                 private String baseUri;
    @Value("${featureflag.token.url:}")           private String tokenUrl;
    @Value("${featureflag.client.id:}")           private String clientId;
    @Value("${featureflag.client.secret:}")       private String clientSecret;
    @Value("${featureflag.tenant.id:}")           private String tenantId;
    @Value("${featureflag.application.id:tipqa}") private String applicationId;
    @Value("${featureflag.timeout.seconds:5}")    private int timeoutSeconds;
    @Value("${featureflag.local.nocache:false}")  private boolean localNoCache;

    private final HttpClient httpClient = HttpClient.newHttpClient();
    private final ObjectMapper objectMapper = new ObjectMapper();
    private String cachedToken;
    private Instant tokenExpiresAt = Instant.EPOCH;

    // Cached snapshot of all flags for this deployment (SST mode). null = not yet loaded.
    // volatile makes that write visible to reader threads. null = not yet loaded.
    private volatile Map<String, Object> snapshot;

    // On-prem (local) mode: flag values read from featureflag.properties on the classpath
    // instead of SST. Active when featureflag.uri is blank. Loaded lazily, once.
    private static final String LOCAL_FLAGS_RESOURCE = "/featureflag.properties";
    private Properties localFlags;

    // Evaluates a boolean flag — the single entry point callers should use.
    public boolean isEnabled(String flagKey) {
        return isEnabled(flagKey, false);
    }

    // Internal implementation. Callers always go through (default-false) and never choose their own fallback.
    private boolean isEnabled(String flagKey, boolean defaultValue) {
        if (flagKey == null || flagKey.isBlank()) {
            return defaultValue;
        }
        if (localMode()) {
            return parseBoolean(localFlags().getProperty(flagKey), defaultValue);
        }
        // SST mode: serve from the snapshot; on a miss (not yet loaded, or key absent) fall
        // back to a live single-flag evaluation.
        Map<String, Object> snap = snapshot;
        Boolean cached = (snap == null) ? null : toBoolean(snap.get(flagKey));
        if (cached != null) {
            return cached;
        }
        return parseBoolean(evaluate(flagKey), defaultValue);
    }

    /**
     * Returns a copy of the current all-flags snapshot (empty if not yet loaded).
     * Backs the bulk {@code /featureflag/all} endpoint used by the frontend.
     */
    public Map<String, Object> getAllFlags() {
        if (localMode()) {
            Map<String, Object> result = new HashMap<>();
            Properties p = localFlags();
            for (String name : p.stringPropertyNames()) {
                result.put(name, parseBoolean(p.getProperty(name), false));
            }
            return result;
        }
        Map<String, Object> s = snapshot;
        return s != null ? new HashMap<>(s) : new HashMap<>();
    }

    /** Warm the snapshot (SST mode) or the local flag cache (on-prem) on application startup. */
    @EventListener(ContextRefreshedEvent.class)
    public void warmUpSnapshot() {
        if (localMode()) {
            localFlags(); // on-prem: pre-load the local flag file
            return;
        }
        refreshSnapshot();
    }

    /**
     * Fetches the full flag set from SST ({@code /flag-evaluation/variations/all}) and atomically
     * swaps it into the snapshot. On any failure the last-good snapshot is kept (never cleared).
     * Interval configurable via {@code featureflag.refresh.ms} (default 60s).
     */
    @Scheduled(fixedDelayString = "${featureflag.refresh.ms:60000}",
               initialDelayString = "${featureflag.refresh.ms:60000}")
    public void refreshSnapshot() {
        if (localMode()) {
            return; // On-prem: flags come from featureflag.properties, never from SST.
        }
        String body = sstGet("/flag-evaluation/variations/all", "snapshot fetch");
        if (body == null) {
            return; // non-200 or failure already logged — keep last-good snapshot
        }
        try {
            Map<String, Object> fresh = objectMapper.readValue(
                    body, new TypeReference<Map<String, Object>>() {});
            snapshot = fresh;
        } catch (Exception e) {
            logger.warn("Feature flag snapshot parse failed ({}) — keeping last-good snapshot",
                    e.getMessage());
        }
    }

    /** Live single-flag boolean evaluation via SST. Returns the raw body on success, else {@code null}. */
    private String evaluate(String flagKey) {
        return sstGet("/flag-evaluation/boolean-variation?flag_key=" + enc(flagKey), "'" + flagKey + "' eval");
    }

    /**
     * Builds an authorized GET against the SST base URI and returns the response body on HTTP 200,
     * or {@code null} on a non-200 or any failure (never throws). {@code context} labels log messages.
     */
    private String sstGet(String pathAndQuery, String context) {
        try {
            String token = getAccessToken();
            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(baseUri + pathAndQuery))
                    .timeout(Duration.ofSeconds(timeoutSeconds))
                    .header("tenant-id", tenantId)
                    .header("application-id", applicationId)
                    .header("Authorization", "Bearer " + token)
                    .GET()
                    .build();

            HttpResponse<String> response =
                    httpClient.send(request, HttpResponse.BodyHandlers.ofString());

            if (response.statusCode() == 200) {
                return response.body();
            }
            logger.warn("Feature flag {} returned HTTP {} — using default/last-good",
                    context, response.statusCode());
            return null;
        } catch (Exception e) {
            logger.warn("Feature flag {} failed ({}) — using default/last-good",
                    context, e.getMessage());
            return null;
        }
    }

    /**
     * Returns a valid bearer token, fetching a fresh one only when the cache is
     * empty or within 30s of expiry. Throws on token-endpoint failure; callers
     * catch and fall back to the default.
     */
    private synchronized String getAccessToken() throws Exception {
        if (cachedToken != null && Instant.now().isBefore(tokenExpiresAt)) {
            return cachedToken;
        }

        String form = "grant_type=" + enc("client_credentials")
                + "&client_id=" + enc(clientId)
                + "&client_secret=" + enc(clientSecret);

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(tokenUrl))
                .timeout(Duration.ofSeconds(timeoutSeconds))
                .header("Content-Type", "application/x-www-form-urlencoded")
                .POST(HttpRequest.BodyPublishers.ofString(form))
                .build();

        HttpResponse<String> response =
                httpClient.send(request, HttpResponse.BodyHandlers.ofString());

        if (response.statusCode() != 200) {
            throw new Exception("Feature flag token request failed with HTTP " + response.statusCode());
        }

        JsonNode json = objectMapper.readTree(response.body());
        if (!json.has("access_token")) {
            throw new Exception("Feature flag token response missing access_token");
        }

        cachedToken = json.get("access_token").asText();
        long expiresIn = json.path("expires_in").asLong(300);
        // Refresh 30s early so a token never expires mid-evaluation.
        tokenExpiresAt = Instant.now().plusSeconds(Math.max(expiresIn - 30, 1));
        return cachedToken;
    }

    private String enc(String value) {
        return URLEncoder.encode(value == null ? "" : value, StandardCharsets.UTF_8);
    }

    /**
     * On-prem (local) mode is active when no SST URI is configured. In that mode flag values
     * are read from {@code featureflag.properties} and SST is never contacted.
     */
    private boolean localMode() {
        return baseUri == null || baseUri.isBlank();
    }

    /**
     * Returns the local flags, loading {@code featureflag.properties} on first use and caching it
     * for the JVM's lifetime. {@code synchronized} so concurrent callers load at most once and
     * always see a fully-loaded result.
     */
    private synchronized Properties localFlags() {
        if (localNoCache) {
            return loadLocalFlags(); // dev mode: re-read so edits apply without a restart
        }
        if (localFlags == null) {
            localFlags = loadLocalFlags();
        }
        return localFlags;
    }

    /** Reads {@code featureflag.properties} from the classpath. Never throws — failures yield an empty set. */
    private Properties loadLocalFlags() {
        Properties p = new Properties();
        try (InputStream in = getClass().getResourceAsStream(LOCAL_FLAGS_RESOURCE)) {
            if (in != null) {
                p.load(in);
            }
        } catch (Exception e) {
            logger.warn("Failed to load {} ({}) — local feature flags fall back to caller defaults",
                    LOCAL_FLAGS_RESOURCE, e.getMessage());
        }
        return p;
    }

    /** Parses a {@code true}/{@code false} string (case-insensitive); any other value yields the default. */
    private static boolean parseBoolean(String value, boolean defaultValue) {
        Boolean b = toBoolean(value);
        return b != null ? b : defaultValue;
    }

    /**
     * Coerces a snapshot/response value to {@code Boolean}, or {@code null} if it isn't a
     * recognizable {@code true}/{@code false} — letting callers treat null as "no value".
     */
    private static Boolean toBoolean(Object value) {
        if (value instanceof Boolean) {
            return (Boolean) value;
        }
        if (value == null) {
            return null;
        }
        String s = String.valueOf(value).trim();
        if ("true".equalsIgnoreCase(s)) {
            return Boolean.TRUE;
        }
        if ("false".equalsIgnoreCase(s)) {
            return Boolean.FALSE;
        }
        return null;
    }
}
