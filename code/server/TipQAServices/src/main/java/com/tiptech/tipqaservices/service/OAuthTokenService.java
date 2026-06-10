// LINT_TAG B2C4D6E8F0A1B3C5D7E9F2A4B6C8D0E2F4A6B8C0D2E4F6A8B0C2D4E6F8A0B2C4
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.domain.TEmailOptions;
import com.tiptech.tipqadatamodel.util.AESUtil;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Handles OAuth 2.0 Client Credentials Grant token acquisition and caching
 * for SMTP authentication (Microsoft 365).
 *
 * Spring Framework note: This is a singleton @Service — one instance lives
 * for the entire application lifetime, shared across all threads.
 * The ConcurrentHashMap tokenCache is therefore safe and efficient:
 * tokens acquired for one BU's email send are reused by subsequent sends
 * until expiry.
 */
@Service("OAuthTokenService")
public class OAuthTokenService {

    private static final Logger logger = LogManager.getLogger(OAuthTokenService.class);

    private static final String MICROSOFT_TOKEN_URL =
            "https://login.microsoftonline.com/%s/oauth2/v2.0/token";

    // This scope tells Azure AD we want access to Office 365 SMTP on behalf of the app
    private static final String MICROSOFT_SMTP_SCOPE =
            "https://outlook.office365.com/.default";

    /*
     * In-memory token cache.
     * Key   : clientId|tenantId|smtpUserName  — unique per OAuth app + mailbox
     * Value : CachedToken holding the access token and its expiry time
     *
     * Spring Boot parallel: you'd use @Cacheable / Spring Cache abstraction.
     * Here we use a plain ConcurrentHashMap because:
     *   1. No Spring Cache is configured in TIP
     *   2. We need custom expiry logic (5-min buffer before actual expiry)
     *   3. Keeps the dependency footprint zero
     */
    private final Map<String, CachedToken> tokenCache = new ConcurrentHashMap<>();

    /*
     * HttpClient is JDK 11+ built-in — no new Maven dependency needed.
     * Spring Boot developers would normally use RestTemplate or WebClient,
     * but TIP has neither configured. JDK HttpClient is the clean choice here.
     *
     * Created once at field-init time (singleton bean = one HttpClient for all calls).
     */
    private final HttpClient httpClient = HttpClient.newHttpClient();

    /*
     * ObjectMapper from Jackson — already on the classpath via Spring MVC.
     * Used to parse the JSON token response from Azure AD.
     * Creating one per bean instance is fine since ObjectMapper is thread-safe
     * after configuration.
     */
    private final ObjectMapper objectMapper = new ObjectMapper();

    /**
     * Returns a valid Bearer access token for Microsoft 365.
     *
     * Flow:
     *   1. Check in-memory cache — return cached token if still valid
     *   2. If absent or near-expiry, POST to Azure AD token endpoint
     *   3. Cache the new token for 55 minutes (tokens expire in 60 min)
     *   4. Return the raw access token string
     *
     * @param emailOptions must have oauthClientId, oauthClientSecret (encrypted),
     *                     oauthTenantId, and smtpUserName populated
     * @throws IOException          if HTTP call to Azure AD fails
     * @throws InterruptedException if the HTTP call thread is interrupted
     */
    public String getMicrosoft365Token(TEmailOptions emailOptions)
            throws IOException, InterruptedException {

        String cacheKey = buildCacheKey(emailOptions);
        logger.warn("[getMicrosoft365Token] ENTER — cacheKey={}", cacheKey);
        CachedToken cached = tokenCache.get(cacheKey);

        if (cached != null && cached.isValid()) {
            logger.warn("[getMicrosoft365Token] Cache HIT — returning cached token (expires={})", cached.expiresAt);
            return cached.accessToken;
        }

        if (cached != null) {
            logger.warn("[getMicrosoft365Token] Cache EXPIRED — fetching fresh token for clientId={}", emailOptions.oauthClientId);
        } else {
            logger.warn("[getMicrosoft365Token] Cache MISS — no entry for this key, fetching fresh token for clientId={}", emailOptions.oauthClientId);
        }

        String accessToken = fetchMicrosoft365Token(emailOptions);

        // Cache for 55 minutes — actual expiry is 60 min but we refresh 5 min early
        Instant expiresAt = Instant.now().plusSeconds(3300);
        tokenCache.put(cacheKey, new CachedToken(accessToken, expiresAt));
        logger.warn("[getMicrosoft365Token] Token cached — cacheKey={} expiresAt={}", cacheKey, expiresAt);
        return accessToken;
    }

    /**
     * Builds the XOAUTH2 string that Jakarta Mail uses for SASL authentication.
     *
     * Microsoft / Gmail SMTP expects this exact format (then Base64-encoded):
     *   user=<email address>\x01auth=Bearer <access_token>\x01\x01
     *
     * The \x01 characters (\001 in octal) are SOH (Start of Heading) control
     * characters defined by the XOAUTH2 SASL spec.
     *
     * @param userEmail   the SMTP username / mailbox address
     * @param accessToken the Bearer token from Azure AD
     * @return Base64-encoded XOAUTH2 string to be used as the SMTP password
     */
    public String buildXOAuth2String(String userEmail, String accessToken) {
        String raw = "user=" + userEmail
                + "\001auth=Bearer " + accessToken
                + "\001\001";
        return java.util.Base64.getEncoder()
                .encodeToString(raw.getBytes(StandardCharsets.UTF_8));
    }

    /**
     * Clears all cached tokens.
     * Call this when OAuth credentials are updated in the UI so the next
     * email send fetches a fresh token with the new credentials.
     */
    public void clearTokenCache() {
        tokenCache.clear();
        logger.info("OAuth token cache cleared");
    }

    /**
     * Evicts the cached token for a specific OAuth app + mailbox combination.
     * Used when OAuth credentials are updated so the next email send fetches
     * a fresh token with the new credentials.
     */
    public void evictToken(TEmailOptions emailOptions) {
        String cacheKey = buildCacheKey(emailOptions);
        boolean wasPresent = tokenCache.remove(cacheKey) != null;
        logger.warn("[evictToken] cacheKey={} wasPresent={}", cacheKey, wasPresent);
    }

    /**
     * Fetches a fresh token directly from Azure AD for test-connection use.
     *
     * Unlike {@link #getMicrosoft365Token}, this method NEVER reads from or
     * writes to the token cache. Every call contacts Azure AD directly with
     * the credentials supplied in {@code emailOptions}.
     *
     * Why a separate method:
     *   getMicrosoft365Token uses a cache shared with the cron email agent.
     *   A two-step "evict then get" pattern has a race window: the cron agent
     *   can re-populate the cache with a valid token between the eviction and
     *   the lookup, causing a test with an invalid secret to succeed because it
     *   gets the agent's freshly-cached valid token instead of fetching its own.
     *   By bypassing the cache entirely, each test call validates exactly the
     *   credentials the caller provides.
     *
     * @param emailOptions must have oauthClientId, oauthClientSecret (encrypted),
     *                     oauthTenantId populated
     * @throws IOException          if the HTTP call to Azure AD fails
     * @throws InterruptedException if the HTTP call thread is interrupted
     */
    public String fetchTokenForTest(TEmailOptions emailOptions)
            throws IOException, InterruptedException {
        logger.warn("[fetchTokenForTest] ENTER — bypassing cache, contacting Azure AD directly for clientId={} tenantId={}",
                emailOptions.oauthClientId, emailOptions.oauthTenantId);
        String accessToken = fetchMicrosoft365Token(emailOptions);
        logger.warn("[fetchTokenForTest] EXIT — fresh token acquired (len={})", accessToken.length());
        return accessToken;
    }

    // -------------------------------------------------------------------------
    // Private helpers
    // -------------------------------------------------------------------------

    /**
     * POSTs to Azure AD token endpoint using Client Credentials Grant.
     *
     * Request body (application/x-www-form-urlencoded):
     *   grant_type=client_credentials
     *   client_id=<app registration client id>
     *   client_secret=<app registration client secret>
     *   scope=https://outlook.office365.com/.default
     *
     * Azure AD responds with JSON containing "access_token" and "expires_in".
     */
    private String fetchMicrosoft365Token(TEmailOptions emailOptions)
            throws IOException, InterruptedException {

        String tokenUrl = String.format(MICROSOFT_TOKEN_URL, emailOptions.oauthTenantId);
        logger.warn("[fetchMicrosoft365Token] ENTER — tokenUrl={} clientId={} tenantId={} smtpUser={}",
                tokenUrl, emailOptions.oauthClientId, emailOptions.oauthTenantId, emailOptions.smtpUserName);

        // Decrypt the client secret. New records are AES-encrypted (all ASCII);
        // legacy records (saved before this fix) are bit-shift-encrypted (contains non-ASCII chars).
        String clientSecret;
        if (emailOptions.oauthClientSecret.chars().anyMatch(c -> c > 127)) {
            // Legacy bit-shift format — decrypt with the old cipher
            clientSecret = emailOptions.decryptPassword(emailOptions.oauthClientSecret);
        } else {
            // New AES format — decrypt with AES (same key used for transport and DB storage)
            clientSecret = new AESUtil().decrypt("passphrase", emailOptions.oauthClientSecret);
        }
        logger.warn("[fetchMicrosoft365Token] Client secret decrypted — encryptedLen={} decryptedLen={} decryptedAllPrintable={}",
                emailOptions.oauthClientSecret != null ? emailOptions.oauthClientSecret.length() : 0,
                clientSecret != null ? clientSecret.length() : 0,
                clientSecret != null && clientSecret.chars().allMatch(c -> c >= 32 && c <= 126));

        String requestBody = "grant_type=" + encode("client_credentials")
                + "&client_id="     + encode(emailOptions.oauthClientId)
                + "&client_secret=" + encode(clientSecret)
                + "&scope="         + encode(MICROSOFT_SMTP_SCOPE);
        logger.warn("[fetchMicrosoft365Token] Sending POST to Azure AD — scope={}", MICROSOFT_SMTP_SCOPE);

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(tokenUrl))
                .header("Content-Type", "application/x-www-form-urlencoded")
                .POST(HttpRequest.BodyPublishers.ofString(requestBody))
                .build();

        logger.warn("[fetchMicrosoft365Token] HTTP request built — awaiting Azure AD response");
        HttpResponse<String> response =
                httpClient.send(request, HttpResponse.BodyHandlers.ofString());
        logger.warn("[fetchMicrosoft365Token] Azure AD responded — HTTP {}", response.statusCode());

        if (response.statusCode() != 200) {
            logger.error("[fetchMicrosoft365Token] FAILED — HTTP {}: {}", response.statusCode(), response.body());
            throw new IOException(
                    "OAuth token request failed with HTTP " + response.statusCode()
                    + ". Verify Client ID, Client Secret, and Tenant ID are correct.");
        }

        JsonNode json = objectMapper.readTree(response.body());

        if (!json.has("access_token")) {
            logger.error("[fetchMicrosoft365Token] FAILED — Response missing access_token: {}", response.body());
            throw new IOException(
                    "OAuth token response did not contain an access_token. Response: "
                    + response.body());
        }

        String accessToken = json.get("access_token").asText();
        long expiresIn = json.has("expires_in") ? json.get("expires_in").asLong() : 3600;
        logger.warn("[fetchMicrosoft365Token] SUCCESS — token received, expiresIn={}s clientId={}",
                expiresIn, emailOptions.oauthClientId);
        return accessToken;
    }

    /**
     * Cache key uniquely identifies a token by the OAuth app + mailbox.
     * Different business units using different OAuth apps will have separate cache entries.
     */
    private String buildCacheKey(TEmailOptions emailOptions) {
        return emailOptions.oauthClientId + "|"
                + emailOptions.oauthTenantId + "|"
                + emailOptions.smtpUserName;
    }

    /**
     * URL-encodes a string for inclusion in an application/x-www-form-urlencoded body.
     * Standard Java — no external library needed.
     */
    private String encode(String value) {
        return URLEncoder.encode(value, StandardCharsets.UTF_8);
    }

    // -------------------------------------------------------------------------
    // Inner class — token cache entry
    // -------------------------------------------------------------------------

    /**
     * Holds a cached access token and its expiry time.
     *
     * isValid() returns true if there are still more than 5 minutes remaining
     * before expiry. This 5-minute buffer ensures we never use a token that
     * is about to expire mid-SMTP-session.
     */
    private static class CachedToken {
        final String accessToken;
        final Instant expiresAt;

        CachedToken(String accessToken, Instant expiresAt) {
            this.accessToken = accessToken;
            this.expiresAt   = expiresAt;
        }

        boolean isValid() {
            // Valid only if more than 5 minutes remain
            return Instant.now().isBefore(expiresAt.minusSeconds(300));
        }
    }
}
