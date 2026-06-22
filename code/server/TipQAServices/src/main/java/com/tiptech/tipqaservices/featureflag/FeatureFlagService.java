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
import java.util.concurrent.atomic.AtomicReference;

/**
 * Thin wrapper over SST's Feature Flag Service.
 *
 * Deployment modes (auto-detected from {@code featureflag.uri}):
 * <ul>
 *   <li><b>Cloud / SST mode</b> — {@code featureflag.uri} is set: flags are read from SST as
 *       described below (token + cached snapshot + live fallback).</li>
 *   <li><b>On-prem / local mode</b> — {@code featureflag.uri} is blank: SST is never contacted.
 *       Flag values are read from {@code featureflag.properties} on the classpath
 *       ({@code WEB-INF/classes}); a flag absent from that file falls back to the caller's
 *       default. No token, no HTTP, no scheduled refresh.</li>
 * </ul>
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

    private final HttpClient httpClient = HttpClient.newHttpClient();
    private final ObjectMapper objectMapper = new ObjectMapper();
    private String cachedToken;
    private Instant tokenExpiresAt = Instant.EPOCH;

    // Cached snapshot of all flags for this deployment. null = not yet loaded.
    // Swapped atomically on refresh; readers never see a partially-built map.
    private final AtomicReference<Map<String, Object>> snapshot = new AtomicReference<>(null);

    // On-prem (local) mode: flag values read from featureflag.properties on the classpath
    // instead of SST. Active when featureflag.uri is blank. Loaded lazily, once.
    private static final String LOCAL_FLAGS_RESOURCE = "/featureflag.properties";
    private volatile Properties localFlags;

    /**
     * Evaluates a boolean flag.
     */
    public boolean isEnabled(String flagKey, boolean defaultValue) {
        if (flagKey == null || flagKey.isBlank()) {
            return defaultValue;
        }
        if (localMode()) {
            return parseBoolean(localFlags().getProperty(flagKey), defaultValue);
        }
        Boolean cached = cachedBoolean(flagKey);
        if (cached != null) {
            return cached;
        }
        // Snapshot miss → live single-flag evaluation (also covers the warm-up window).
        String body = evaluate("boolean-variation", flagKey);
        if (body == null) {
            return defaultValue;
        }
        String trimmed = body.trim();
        if ("true".equalsIgnoreCase(trimmed)) {
            return true;
        }
        if ("false".equalsIgnoreCase(trimmed)) {
            return false;
        }
        return defaultValue;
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
        Map<String, Object> s = snapshot.get();
        return s != null ? new HashMap<>(s) : new HashMap<>();
    }

    /**
     * Reads a boolean from the cached snapshot. Returns {@code null} on a miss (snapshot
     * not loaded, key absent, or value not boolean-like) so the caller can fall back to a
     * live evaluation.
     */
    private Boolean cachedBoolean(String flagKey) {
        Map<String, Object> s = snapshot.get();
        if (s == null) {
            return null;
        }
        Object v = s.get(flagKey);
        if (v instanceof Boolean) {
            return (Boolean) v;
        }
        if (v != null) {
            String str = String.valueOf(v).trim();
            if ("true".equalsIgnoreCase(str)) {
                return Boolean.TRUE;
            }
            if ("false".equalsIgnoreCase(str)) {
                return Boolean.FALSE;
            }
        }
        return null;
    }

    /** Warm the snapshot once on application startup (SST mode only). */
    @EventListener(ContextRefreshedEvent.class)
    public void warmUpSnapshot() {
        if (localMode()) {
            // On-prem: no SST. Load the local flag file now so it's ready (and logged) at startup.
            localFlags();
            logger.info("Feature flags in LOCAL mode (featureflag.uri blank) — reading {}, SST disabled",
                    LOCAL_FLAGS_RESOURCE);
            return;
        }
        logger.info("Warming feature flag snapshot on startup...");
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
        try {
            String token = getAccessToken();
            String url = baseUri + "/flag-evaluation/variations/all";

            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(url))
                    .timeout(Duration.ofSeconds(timeoutSeconds))
                    .header("tenant-id", tenantId)
                    .header("application-id", applicationId)
                    .header("Authorization", "Bearer " + token)
                    .GET()
                    .build();

            HttpResponse<String> response =
                    httpClient.send(request, HttpResponse.BodyHandlers.ofString());

            if (response.statusCode() == 200) {
                Map<String, Object> fresh = objectMapper.readValue(
                        response.body(), new TypeReference<Map<String, Object>>() {});
                snapshot.set(fresh);
                logger.info("Feature flag snapshot refreshed ({} flags)", fresh.size());
            } else {
                logger.warn("Feature flag snapshot fetch returned HTTP {} — keeping last-good snapshot",
                        response.statusCode());
            }
        } catch (Exception e) {
            logger.warn("Feature flag snapshot refresh failed ({}) — keeping last-good snapshot",
                    e.getMessage());
        }
    }

    /**
     * Performs the flag-evaluation HTTP GET. Returns the raw response body on
     * HTTP 200, or {@code null} on any failure (never throws).
     */
    private String evaluate(String variation, String flagKey) {
        try {
            String token = getAccessToken();
            String url = baseUri + "/flag-evaluation/" + variation
                    + "?flag_key=" + enc(flagKey);

            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(url))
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
            logger.warn("Feature flag '{}' eval returned HTTP {} — using default",
                    flagKey, response.statusCode());
            return null;
        } catch (Exception e) {
            logger.warn("Feature flag '{}' eval failed ({}) — using default",
                    flagKey, e.getMessage());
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
        logger.info("Feature flag access token refreshed (expiresIn={}s)", expiresIn);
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
     * Lazily loads {@code featureflag.properties} from the classpath, once. Never throws — a
     * missing or unreadable file yields an empty set, so every flag falls back to its default.
     */
    private Properties localFlags() {
        Properties p = localFlags;
        if (p == null) {
            synchronized (this) {
                p = localFlags;
                if (p == null) {
                    p = new Properties();
                    try (InputStream in = getClass().getResourceAsStream(LOCAL_FLAGS_RESOURCE)) {
                        if (in != null) {
                            p.load(in);
                            logger.info("Loaded {} local feature flag(s) from {}", p.size(), LOCAL_FLAGS_RESOURCE);
                        } else {
                            logger.info("{} not found on classpath — local feature flags fall back to caller defaults",
                                    LOCAL_FLAGS_RESOURCE);
                        }
                    } catch (Exception e) {
                        logger.warn("Failed to load {} ({}) — local feature flags fall back to caller defaults",
                                LOCAL_FLAGS_RESOURCE, e.getMessage());
                    }
                    localFlags = p;
                }
            }
        }
        return p;
    }

    /** Parses a {@code true}/{@code false} string (case-insensitive); any other value yields the default. */
    private boolean parseBoolean(String value, boolean defaultValue) {
        if (value == null) {
            return defaultValue;
        }
        String trimmed = value.trim();
        if ("true".equalsIgnoreCase(trimmed)) {
            return true;
        }
        if ("false".equalsIgnoreCase(trimmed)) {
            return false;
        }
        return defaultValue;
    }
}
