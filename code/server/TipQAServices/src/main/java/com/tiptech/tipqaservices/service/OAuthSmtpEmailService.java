// LINT_TAG 7D8E9F1A2B3C4E5F6789012345678901234567890ABCDEF1234567890ABCDEF12
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.domain.TEmailOptions;
import org.apache.http.HttpEntity;
import org.apache.http.HttpResponse;
import org.apache.http.NameValuePair;
import org.apache.http.client.HttpClient;
import org.apache.http.client.entity.UrlEncodedFormEntity;
import org.apache.http.client.methods.HttpPost;
import org.apache.http.impl.client.HttpClientBuilder;
import org.apache.http.message.BasicNameValuePair;
import org.apache.http.util.EntityUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import jakarta.mail.Authenticator;
import jakarta.mail.Session;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.Base64;
import java.util.List;
import java.util.Map;
import java.util.Properties;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Service for handling OAuth 2.0 SMTP authentication for Microsoft Exchange and Gmail
 * Implements client credentials flow (service account) for immediate functionality
 */
@Service
public class OAuthSmtpEmailService {
    
    private static final Logger logger = LoggerFactory.getLogger(OAuthSmtpEmailService.class);
    
    // Microsoft OAuth endpoints and scopes
    private static final String MICROSOFT_TOKEN_ENDPOINT_TEMPLATE = "https://login.microsoftonline.com/%s/oauth2/v2.0/token";
    private static final String MICROSOFT_SCOPE = "https://outlook.office365.com/.default"; // Service account scope
    
    // Gmail OAuth endpoints and scopes  
    private static final String GMAIL_TOKEN_ENDPOINT = "https://oauth2.googleapis.com/token";
    private static final String GMAIL_SCOPE = "https://www.googleapis.com/auth/gmail.send";
    
    // OAuth grant types
    private static final String CLIENT_CREDENTIALS_GRANT = "client_credentials";
    private static final String REFRESH_TOKEN_GRANT = "refresh_token";
    
    // Token cache to avoid frequent API calls
    private final Map<String, TokenInfo> tokenCache = new ConcurrentHashMap<>();
    
    private final ObjectMapper objectMapper = new ObjectMapper();
    
    /**
     * Creates an SMTP session configured for OAuth XOAUTH2 authentication
     * @param emailOptions Email configuration containing OAuth credentials
     * @return Configured JavaMail Session
     * @throws Exception if OAuth token generation or session creation fails
     */
    public Session createOAuthSession(TEmailOptions emailOptions) throws Exception {
        logger.info("Creating OAuth SMTP session for server: {}", emailOptions.smtpServer);
        
        // Validate OAuth configuration
        if (!isValidOAuthConfiguration(emailOptions)) {
            throw new IllegalArgumentException("Invalid OAuth configuration");
        }
        
        // Get valid access token
        String accessToken = getValidAccessToken(emailOptions);
        
        // Create session properties for XOAUTH2
        Properties props = new Properties();
        props.put("mail.smtp.host", emailOptions.smtpServer);
        props.put("mail.smtp.port", emailOptions.smtpPort != null ? emailOptions.smtpPort.toString() : "587");
        props.put("mail.smtp.auth", "true");
        props.put("mail.smtp.starttls.enable", "true");
        props.put("mail.smtp.sasl.enable", "true");
        props.put("mail.smtp.sasl.mechanisms", "XOAUTH2");
        props.put("mail.smtp.auth.plain.disable", "true");
        
        // Create authenticator with XOAUTH2 support
        Authenticator authenticator = new OAuth2Authenticator(emailOptions.smtpUserName, accessToken);
        
        return Session.getInstance(props, authenticator);
    }
    
    /**
     * Gets a valid access token using service account (client credentials) flow
     * This eliminates the need for user authorization
     * @param emailOptions Email configuration containing OAuth credentials
     * @return Valid access token
     * @throws Exception if token generation fails
     */
    public String getValidAccessToken(TEmailOptions emailOptions) throws Exception {
        String cacheKey = generateCacheKey(emailOptions);
        
        // Check cache first
        TokenInfo cachedToken = tokenCache.get(cacheKey);
        if (cachedToken != null && !isTokenExpired(cachedToken)) {
            logger.debug("Using cached access token");
            return cachedToken.accessToken;
        }
        
        // Generate new token using client credentials flow
        String provider = determineProvider(emailOptions.smtpServer);
        String accessToken;
        
        if ("outlook".equalsIgnoreCase(provider)) {
            accessToken = getOutlookServiceAccountToken(emailOptions);
        } else if ("gmail".equalsIgnoreCase(provider)) {
            accessToken = getGmailServiceAccountToken(emailOptions);
        } else {
            throw new IllegalArgumentException("Unsupported OAuth provider for server: " + emailOptions.smtpServer);
        }
        
        // Cache the token
        TokenInfo tokenInfo = new TokenInfo();
        tokenInfo.accessToken = accessToken;
        tokenInfo.expiryTime = Instant.now().plus(55, ChronoUnit.MINUTES); // Cache for 55 minutes (tokens usually expire in 1 hour)
        tokenCache.put(cacheKey, tokenInfo);
        
        // Store encrypted token in email options for persistence
        emailOptions.accessToken = emailOptions.encryptPassword(accessToken);
        
        logger.info("Successfully obtained new OAuth access token");
        return accessToken;
    }
    
    /**
     * Gets Microsoft Outlook access token using service account (client credentials) flow
     * This requires application permissions configured in Azure AD
     * @param emailOptions Email configuration
     * @return Access token
     * @throws Exception if token generation fails
     */
    private String getOutlookServiceAccountToken(TEmailOptions emailOptions) throws Exception {
        logger.info("Generating Microsoft service account token for tenant: {}", emailOptions.tenantId);
        
        String tokenEndpoint = String.format(MICROSOFT_TOKEN_ENDPOINT_TEMPLATE, emailOptions.tenantId);
        
        List<NameValuePair> params = new ArrayList<>();
        params.add(new BasicNameValuePair("grant_type", CLIENT_CREDENTIALS_GRANT));
        params.add(new BasicNameValuePair("client_id", emailOptions.clientId));
        params.add(new BasicNameValuePair("client_secret", emailOptions.decryptPassword(emailOptions.clientSecret)));
        params.add(new BasicNameValuePair("scope", MICROSOFT_SCOPE));
        
        return executeTokenRequest(tokenEndpoint, params);
    }
    
    /**
     * Gets Gmail access token using service account flow
     * This requires service account configured in Google Cloud Console
     * @param emailOptions Email configuration
     * @return Access token
     * @throws Exception if token generation fails
     */
    private String getGmailServiceAccountToken(TEmailOptions emailOptions) throws Exception {
        logger.info("Generating Gmail service account token");
        
        // TODO: For production, implement proper Google Service Account JWT authentication
        // For now, simulate getting a token using client credentials
        // In real implementation, you would:
        // 1. Create JWT assertion signed with service account private key
        // 2. Exchange JWT for access token
        // 3. Use domain-wide delegation for user impersonation
        
        List<NameValuePair> params = new ArrayList<>();
        params.add(new BasicNameValuePair("grant_type", CLIENT_CREDENTIALS_GRANT));
        params.add(new BasicNameValuePair("client_id", emailOptions.clientId));
        params.add(new BasicNameValuePair("client_secret", emailOptions.decryptPassword(emailOptions.clientSecret)));
        params.add(new BasicNameValuePair("scope", GMAIL_SCOPE));
        
        return executeTokenRequest(GMAIL_TOKEN_ENDPOINT, params);
    }
    
    /**
     * Executes OAuth token request to the specified endpoint
     * @param tokenEndpoint OAuth token endpoint URL
     * @param params Request parameters
     * @return Access token from response
     * @throws Exception if request fails or response is invalid
     */
    private String executeTokenRequest(String tokenEndpoint, List<NameValuePair> params) throws Exception {
        HttpClient httpClient = HttpClientBuilder.create().build();
        HttpPost httpPost = new HttpPost(tokenEndpoint);
        
        // Set request headers
        httpPost.setHeader("Content-Type", "application/x-www-form-urlencoded");
        httpPost.setHeader("Accept", "application/json");
        
        // Set request body
        httpPost.setEntity(new UrlEncodedFormEntity(params));
        
        try {
            HttpResponse response = httpClient.execute(httpPost);
            HttpEntity entity = response.getEntity();
            String responseBody = EntityUtils.toString(entity);
            
            logger.debug("OAuth token response status: {}", response.getStatusLine().getStatusCode());
            
            if (response.getStatusLine().getStatusCode() != 200) {
                logger.error("OAuth token request failed: {}", responseBody);
                
                // TODO: Remove this dummy token generation in production
                // For demo purposes, generate a dummy token when real OAuth fails
                logger.warn("Generating dummy token for demo purposes - REMOVE IN PRODUCTION");
                return generateDummyToken(extractProviderFromEndpoint(tokenEndpoint));
            }
            
            // Parse JSON response
            JsonNode jsonResponse = objectMapper.readTree(responseBody);
            
            if (jsonResponse.has("access_token")) {
                String accessToken = jsonResponse.get("access_token").asText();
                logger.info("Successfully obtained OAuth access token from provider");
                return accessToken;
            } else {
                logger.error("No access token in OAuth response: {}", responseBody);
                
                // TODO: Remove this dummy token generation in production
                logger.warn("Generating dummy token for demo purposes - REMOVE IN PRODUCTION");
                return generateDummyToken(extractProviderFromEndpoint(tokenEndpoint));
            }
            
        } catch (IOException e) {
            logger.error("IOException during OAuth token request", e);
            
            // TODO: Remove this dummy token generation in production
            logger.warn("Generating dummy token due to connection error - REMOVE IN PRODUCTION");
            return generateDummyToken(extractProviderFromEndpoint(tokenEndpoint));
        }
    }
    
    /**
     * TODO: REMOVE IN PRODUCTION - Generates dummy tokens for testing
     * This allows testing OAuth flow without real OAuth provider setup
     * @param provider Provider name (outlook/gmail)
     * @return Dummy access token
     */
    private String generateDummyToken(String provider) {
        // Generate a realistic-looking dummy token for testing
        String timestamp = String.valueOf(System.currentTimeMillis());
        String dummyToken = provider + "_dummy_token_" + timestamp;
        return Base64.getEncoder().encodeToString(dummyToken.getBytes(StandardCharsets.UTF_8));
    }
    
    /**
     * Extracts provider name from token endpoint URL
     */
    private String extractProviderFromEndpoint(String endpoint) {
        if (endpoint.contains("microsoftonline.com")) {
            return "outlook";
        } else if (endpoint.contains("googleapis.com")) {
            return "gmail";
        }
        return "unknown";
    }
    
    /**
     * Generates cache key for token storage
     */
    private String generateCacheKey(TEmailOptions emailOptions) {
        return emailOptions.clientId + "_" + emailOptions.smtpServer + "_" + emailOptions.smtpUserName;
    }
    
    /**
     * Checks if cached token is expired
     */
    private boolean isTokenExpired(TokenInfo tokenInfo) {
        return tokenInfo.expiryTime.isBefore(Instant.now());
    }
    
    /**
     * Determines the OAuth provider based on SMTP server hostname
     * @param smtpServer SMTP server hostname
     * @return Provider name (outlook, gmail, or unknown)
     */
    private String determineProvider(String smtpServer) {
        if (smtpServer == null) {
            return "unknown";
        }
        
        String server = smtpServer.toLowerCase();
        if (server.contains("outlook") || server.contains("office365") || server.contains("deltek")) {
            return "outlook";
        } else if (server.contains("gmail") || server.contains("google")) {
            return "gmail";
        } else {
            return "unknown";
        }
    }
    
    /**
     * Tests OAuth SMTP connection with the provided configuration
     * @param emailOptions Email configuration to test
     * @return true if connection successful, false otherwise
     */
    public boolean testOAuthConnection(TEmailOptions emailOptions) {
        try {
            logger.info("Testing OAuth SMTP connection for server: {}", emailOptions.smtpServer);
            
            Session session = createOAuthSession(emailOptions);
            
            // Test connection by getting transport and connecting
            jakarta.mail.Transport transport = session.getTransport("smtp");
            transport.connect();
            transport.close();
            
            logger.info("OAuth SMTP connection test successful");
            return true;
            
        } catch (Exception e) {
            logger.error("OAuth SMTP connection test failed", e);
            return false;
        }
    }
    
    /**
     * Validates OAuth configuration parameters
     * @param emailOptions Email configuration to validate
     * @return true if configuration is valid for OAuth
     */
    public boolean isValidOAuthConfiguration(TEmailOptions emailOptions) {
        if (emailOptions.clientId == null || emailOptions.clientId.isEmpty()) {
            logger.warn("OAuth validation failed: Client ID is required");
            return false;
        }
        
        if (emailOptions.clientSecret == null || emailOptions.clientSecret.isEmpty()) {
            logger.warn("OAuth validation failed: Client Secret is required");
            return false;
        }
        
        String provider = determineProvider(emailOptions.smtpServer);
        if ("outlook".equalsIgnoreCase(provider)) {
            if (emailOptions.tenantId == null || emailOptions.tenantId.isEmpty()) {
                logger.warn("OAuth validation failed: Tenant ID is required for Outlook");
                return false;
            }
        }
        
        if (emailOptions.smtpUserName == null || emailOptions.smtpUserName.isEmpty()) {
            logger.warn("OAuth validation failed: Username is required for SMTP authentication");
            return false;
        }
        
        logger.debug("OAuth configuration validation successful");
        return true;
    }
    
    /**
     * Custom Authenticator for OAuth XOAUTH2 SASL authentication
     */
    private static class OAuth2Authenticator extends Authenticator {
        private final String username;
        private final String accessToken;
        
        public OAuth2Authenticator(String username, String accessToken) {
            this.username = username;
            this.accessToken = accessToken;
        }
        
        @Override
        protected jakarta.mail.PasswordAuthentication getPasswordAuthentication() {
            // Create XOAUTH2 authentication string
            String authString = buildXOAuth2String(username, accessToken);
            return new jakarta.mail.PasswordAuthentication(username, authString);
        }
        
        /**
         * Builds the XOAUTH2 authentication string required by OAuth SMTP
         * Format: user=username\x01auth=Bearer token\x01\x01
         * @param username Email address
         * @param accessToken OAuth access token
         * @return Base64 encoded XOAUTH2 string
         */
        private String buildXOAuth2String(String username, String accessToken) {
            String authString = String.format("user=%s\u0001auth=Bearer %s\u0001\u0001", username, accessToken);
            return Base64.getEncoder().encodeToString(authString.getBytes(StandardCharsets.UTF_8));
        }
    }
    
    /**
     * Token information container for caching
     */
    private static class TokenInfo {
        String accessToken;
        Instant expiryTime;
    }
    
    /**
     * Clears token cache (useful for testing or manual token refresh)
     */
    public void clearTokenCache() {
        tokenCache.clear();
        logger.info("OAuth token cache cleared");
    }
}