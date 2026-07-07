package com.tiptech.tipqaservices.service.featureflag;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.File;
import java.io.FileInputStream;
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
    private volatile Map<String, Object> snapshot;

    private static final String LOCAL_FLAGS_RESOURCE = "/featureflag.properties";
    private Properties localFlags;

    public boolean isEnabled(String flagKey) {
        if (flagKey == null || flagKey.isBlank()) {
            return false;
        }
        if (localMode()) {
            return Boolean.TRUE.equals(toBoolean(localFlags().getProperty(flagKey)));
        }
        Map<String, Object> snap = snapshot;
        Boolean value = (snap != null) ? toBoolean(snap.get(flagKey)) : null;
        if (value == null) {
            // snapshot miss → live single-flag evaluation
            value = toBoolean(sstGet("/flag-evaluation/boolean-variation?flag_key=" + enc(flagKey),
                    "'" + flagKey + "' eval"));
        }
        return Boolean.TRUE.equals(value);        // default: false
    }

    public Map<String, Object> getAllFlags() {
        if (localMode()) {
            Map<String, Object> result = new HashMap<>();
            Properties p = localFlags();
            for (String name : p.stringPropertyNames()) {
                result.put(name, Boolean.TRUE.equals(toBoolean(p.getProperty(name))));
            }
            return result;
        }
        String body = sstGet("/flag-evaluation/variations/all", "snapshot fetch");
        if (body != null) {
            try {
                snapshot = objectMapper.readValue(body, new TypeReference<Map<String, Object>>() {});
            } catch (Exception e) {
                logger.warn("Feature flag snapshot parse failed ({}) — keeping last-good snapshot",
                        e.getMessage());
            }
        }
        Map<String, Object> s = snapshot;
        return s != null ? new HashMap<>(s) : new HashMap<>();
    }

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
     * Returns a valid bearer token, fetching a fresh one only when the cache is empty or within 30s
     * of expiry.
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

    /** Local mode is active when no SST URI is configured. */
    private boolean localMode() {
        return baseUri == null || baseUri.isBlank();
    }

    private synchronized Properties localFlags() {
        if (localFlags == null) {
            Properties p = new Properties();
            try (InputStream in = getClass().getResourceAsStream(LOCAL_FLAGS_RESOURCE)) {
                if (in != null) {
                    p.load(in);
                }
            } catch (Exception e) {
                logger.warn("Failed to load {} ({}) — local flags fall back to false",
                        LOCAL_FLAGS_RESOURCE, e.getMessage());
            }
            String installDir = System.getenv("TIPWEB_INSTALL_DIR");
            if (installDir != null && !installDir.isBlank()) {
                File externalFile = new File(installDir + File.separator + PropertyUtil.TIPQA_WEB_MISC_FOLDER
                        + File.separator + "featureflag.properties");
                if (externalFile.isFile() && externalFile.canRead()) {
                    try (InputStream in = new FileInputStream(externalFile)) {
                        p.load(in); // external entries override the bundled copy
                    } catch (Exception e) {
                        logger.warn("Failed to load external {} ({}) — using bundled flags",
                                externalFile.getPath(), e.getMessage());
                    }
                }
            }
            localFlags = p;
        }
        return localFlags;
    }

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
