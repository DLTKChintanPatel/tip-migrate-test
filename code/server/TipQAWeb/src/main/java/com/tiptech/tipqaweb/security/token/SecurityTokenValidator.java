// LINT_TAG SECURITY_TOKEN_VALIDATOR_O7N6M5L4K3J2
package com.tiptech.tipqaweb.security.token;

import com.tiptech.tipqaweb.security.JwtUtil;
import com.tiptech.tipqaweb.security.audit.SecurityAuditLogger;
import com.tiptech.tipqaweb.security.model.JwtUser;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Component;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.security.InvalidKeyException;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.Duration;
import java.time.Instant;
import java.util.Base64;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.TimeUnit;

/**
 * Comprehensive security token validator for real-time communications
 * with advanced validation and token management capabilities
 */
@Component
public class SecurityTokenValidator {
    
    private static final Logger logger = LogManager.getLogger(SecurityTokenValidator.class);
    
    @Autowired
    private JwtUtil jwtUtil;
    
    @Autowired
    private RedisTemplate<String, Object> redisTemplate;
    
    @Autowired
    private SecurityAuditLogger auditLogger;
    
    private static final String TOKEN_CACHE_PREFIX = "secure_token:";
    private static final String TOKEN_BLACKLIST_PREFIX = "token_blacklist:";
    private static final String TEMP_TOKEN_PREFIX = "temp_token:";
    
    private static final String HMAC_ALGORITHM = "HmacSHA256";
    private static final int TOKEN_LENGTH = 32;
    private static final Duration DEFAULT_TOKEN_EXPIRY = Duration.ofMinutes(15);
    
    private final SecureRandom secureRandom = new SecureRandom();
    
    /**
     * Security token information
     */
    public static class SecurityToken {
        private String token;
        private String userId;
        private String sessionId;
        private String purpose;
        private Instant issuedAt;
        private Instant expiresAt;
        private String ipAddress;
        private Map<String, String> claims;
        
        public SecurityToken() {
            this.claims = new HashMap<>();
        }
        
        // Getters and setters
        public String getToken() { return token; }
        public void setToken(String token) { this.token = token; }
        
        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        
        public String getSessionId() { return sessionId; }
        public void setSessionId(String sessionId) { this.sessionId = sessionId; }
        
        public String getPurpose() { return purpose; }
        public void setPurpose(String purpose) { this.purpose = purpose; }
        
        public Instant getIssuedAt() { return issuedAt; }
        public void setIssuedAt(Instant issuedAt) { this.issuedAt = issuedAt; }
        
        public Instant getExpiresAt() { return expiresAt; }
        public void setExpiresAt(Instant expiresAt) { this.expiresAt = expiresAt; }
        
        public String getIpAddress() { return ipAddress; }
        public void setIpAddress(String ipAddress) { this.ipAddress = ipAddress; }
        
        public Map<String, String> getClaims() { return claims; }
        public void setClaims(Map<String, String> claims) { this.claims = claims; }
        
        public boolean isExpired() {
            return Instant.now().isAfter(expiresAt);
        }
    }
    
    /**
     * Token validation result
     */
    public static class TokenValidationResult {
        private boolean valid;
        private SecurityToken token;
        private String reason;
        private JwtUser user;
        
        public TokenValidationResult(boolean valid, SecurityToken token, String reason, JwtUser user) {
            this.valid = valid;
            this.token = token;
            this.reason = reason;
            this.user = user;
        }
        
        public boolean isValid() { return valid; }
        public SecurityToken getToken() { return token; }
        public String getReason() { return reason; }
        public JwtUser getUser() { return user; }
    }
    
    /**
     * Validates a JWT token for real-time communications
     */
    public TokenValidationResult validateJwtToken(String jwtToken, String ipAddress) {
        try {
            // Parse JWT token
            JwtUser user = jwtUtil.parseToken(jwtToken);
            if (user == null) {
                auditLogger.logSecurityViolation("TOKEN_VALIDATION_FAILED", null, ipAddress,
                                                "Invalid JWT token", Map.of("token_type", "JWT"));
                return new TokenValidationResult(false, null, "Invalid JWT token", null);
            }
            
            // Check if token is blacklisted
            if (isTokenBlacklisted(jwtToken)) {
                auditLogger.logSecurityViolation("BLACKLISTED_TOKEN_USED", user.getUsername(), ipAddress,
                                                "Attempt to use blacklisted JWT token", Map.of("token_type", "JWT"));
                return new TokenValidationResult(false, null, "Token is blacklisted", user);
            }
            
            // Additional JWT-specific validations
            if (!validateJwtClaims(user, ipAddress)) {
                auditLogger.logSecurityViolation("JWT_CLAIMS_VALIDATION_FAILED", user.getUsername(), ipAddress,
                                                "JWT claims validation failed", Map.of("token_type", "JWT"));
                return new TokenValidationResult(false, null, "JWT claims validation failed", user);
            }
            
            auditLogger.logEncryptionEvent("JWT_TOKEN_VALIDATED", "JWT", true, user.getUsername());
            return new TokenValidationResult(true, null, "Valid JWT token", user);
            
        } catch (Exception e) {
            logger.error("Error validating JWT token", e);
            auditLogger.logSecurityViolation("TOKEN_VALIDATION_ERROR", null, ipAddress,
                                            "JWT validation error: " + e.getMessage(), Map.of("token_type", "JWT"));
            return new TokenValidationResult(false, null, "Token validation error", null);
        }
    }
    
    /**
     * Validates a security token for specific operations
     */
    public TokenValidationResult validateSecurityToken(String tokenValue, String userId, 
                                                      String sessionId, String ipAddress, String purpose) {
        try {
            // Get token from cache
            SecurityToken token = getSecurityToken(tokenValue);
            if (token == null) {
                auditLogger.logSecurityViolation("TOKEN_NOT_FOUND", userId, ipAddress,
                                                "Security token not found", 
                                                Map.of("token_purpose", purpose, "token_type", "SECURITY"));
                return new TokenValidationResult(false, null, "Token not found", null);
            }
            
            // Validate token expiry
            if (token.isExpired()) {
                removeSecurityToken(tokenValue);
                auditLogger.logSecurityViolation("EXPIRED_TOKEN_USED", userId, ipAddress,
                                                "Attempt to use expired security token",
                                                Map.of("token_purpose", purpose, "token_type", "SECURITY"));
                return new TokenValidationResult(false, token, "Token expired", null);
            }
            
            // Validate user ID
            if (!userId.equals(token.getUserId())) {
                auditLogger.logSecurityViolation("TOKEN_USER_MISMATCH", userId, ipAddress,
                                                "Security token user ID mismatch",
                                                Map.of("expected_user", userId, "token_user", token.getUserId()));
                return new TokenValidationResult(false, token, "User ID mismatch", null);
            }
            
            // Validate session ID
            if (sessionId != null && !sessionId.equals(token.getSessionId())) {
                auditLogger.logSecurityViolation("TOKEN_SESSION_MISMATCH", userId, ipAddress,
                                                "Security token session ID mismatch",
                                                Map.of("expected_session", sessionId, "token_session", token.getSessionId()));
                return new TokenValidationResult(false, token, "Session ID mismatch", null);
            }
            
            // Validate purpose
            if (purpose != null && !purpose.equals(token.getPurpose())) {
                auditLogger.logSecurityViolation("TOKEN_PURPOSE_MISMATCH", userId, ipAddress,
                                                "Security token purpose mismatch",
                                                Map.of("expected_purpose", purpose, "token_purpose", token.getPurpose()));
                return new TokenValidationResult(false, token, "Purpose mismatch", null);
            }
            
            // Validate IP address (if configured to be strict)
            if (token.getIpAddress() != null && !token.getIpAddress().equals(ipAddress)) {
                logger.warn("IP address changed for security token - User: {}, Old: {}, New: {}", 
                           userId, token.getIpAddress(), ipAddress);
                auditLogger.logSecurityViolation("TOKEN_IP_CHANGE", userId, ipAddress,
                                                "IP address changed for security token",
                                                Map.of("old_ip", token.getIpAddress(), "new_ip", ipAddress));
                // Don't fail validation but log the change
            }
            
            auditLogger.logEncryptionEvent("SECURITY_TOKEN_VALIDATED", "SECURITY_TOKEN", true, userId);
            return new TokenValidationResult(true, token, "Valid security token", null);
            
        } catch (Exception e) {
            logger.error("Error validating security token", e);
            auditLogger.logSecurityViolation("SECURITY_TOKEN_VALIDATION_ERROR", userId, ipAddress,
                                            "Security token validation error: " + e.getMessage(),
                                            Map.of("token_purpose", purpose));
            return new TokenValidationResult(false, null, "Token validation error", null);
        }
    }
    
    /**
     * Generates a secure token for specific operations
     */
    public SecurityToken generateSecurityToken(String userId, String sessionId, String ipAddress, 
                                             String purpose, Duration expiry) {
        try {
            SecurityToken token = new SecurityToken();
            token.setToken(generateSecureTokenValue());
            token.setUserId(userId);
            token.setSessionId(sessionId);
            token.setIpAddress(ipAddress);
            token.setPurpose(purpose);
            token.setIssuedAt(Instant.now());
            token.setExpiresAt(Instant.now().plus(expiry));
            
            // Store token in cache
            storeSecurityToken(token);
            
            logger.debug("Generated security token for user {} purpose {}", userId, purpose);
            auditLogger.logEncryptionEvent("SECURITY_TOKEN_GENERATED", "SECURITY_TOKEN", true, userId);
            
            return token;
            
        } catch (Exception e) {
            logger.error("Error generating security token", e);
            auditLogger.logEncryptionEvent("SECURITY_TOKEN_GENERATION_FAILED", "SECURITY_TOKEN", false, userId);
            throw new RuntimeException("Token generation failed", e);
        }
    }
    
    /**
     * Generates a temporary token for short-lived operations
     */
    public String generateTemporaryToken(String userId, String operation, Duration expiry) {
        try {
            String token = generateSecureTokenValue();
            String key = TEMP_TOKEN_PREFIX + token;
            
            Map<String, String> tokenData = new HashMap<>();
            tokenData.put("user_id", userId);
            tokenData.put("operation", operation);
            tokenData.put("issued_at", Instant.now().toString());
            
            redisTemplate.opsForHash().putAll(key, tokenData);
            redisTemplate.expire(key, expiry.getSeconds(), TimeUnit.SECONDS);
            
            logger.debug("Generated temporary token for user {} operation {}", userId, operation);
            auditLogger.logEncryptionEvent("TEMP_TOKEN_GENERATED", "TEMP_TOKEN", true, userId);
            
            return token;
            
        } catch (Exception e) {
            logger.error("Error generating temporary token", e);
            auditLogger.logEncryptionEvent("TEMP_TOKEN_GENERATION_FAILED", "TEMP_TOKEN", false, userId);
            throw new RuntimeException("Temporary token generation failed", e);
        }
    }
    
    /**
     * Validates a temporary token
     */
    public boolean validateTemporaryToken(String token, String userId, String operation) {
        try {
            String key = TEMP_TOKEN_PREFIX + token;
            Map<Object, Object> tokenData = redisTemplate.opsForHash().entries(key);
            
            if (tokenData.isEmpty()) {
                auditLogger.logSecurityViolation("TEMP_TOKEN_NOT_FOUND", userId, null,
                                                "Temporary token not found", Map.of("operation", operation));
                return false;
            }
            
            String storedUserId = (String) tokenData.get("user_id");
            String storedOperation = (String) tokenData.get("operation");
            
            if (!userId.equals(storedUserId) || !operation.equals(storedOperation)) {
                auditLogger.logSecurityViolation("TEMP_TOKEN_MISMATCH", userId, null,
                                                "Temporary token validation mismatch",
                                                Map.of("operation", operation));
                return false;
            }
            
            // Token is valid, remove it (single use)
            redisTemplate.delete(key);
            
            auditLogger.logEncryptionEvent("TEMP_TOKEN_VALIDATED", "TEMP_TOKEN", true, userId);
            return true;
            
        } catch (Exception e) {
            logger.error("Error validating temporary token", e);
            auditLogger.logSecurityViolation("TEMP_TOKEN_VALIDATION_ERROR", userId, null,
                                            "Temporary token validation error: " + e.getMessage(),
                                            Map.of("operation", operation));
            return false;
        }
    }
    
    /**
     * Blacklists a token
     */
    public void blacklistToken(String token, String reason, Duration duration) {
        try {
            String key = TOKEN_BLACKLIST_PREFIX + token;
            Map<String, String> blacklistData = new HashMap<>();
            blacklistData.put("reason", reason);
            blacklistData.put("blacklisted_at", Instant.now().toString());
            
            redisTemplate.opsForHash().putAll(key, blacklistData);
            redisTemplate.expire(key, duration.getSeconds(), TimeUnit.SECONDS);
            
            logger.info("Token blacklisted: {} - Reason: {}", token.substring(0, 8) + "...", reason);
            
        } catch (Exception e) {
            logger.error("Error blacklisting token", e);
        }
    }
    
    /**
     * Checks if a token is blacklisted
     */
    private boolean isTokenBlacklisted(String token) {
        try {
            String key = TOKEN_BLACKLIST_PREFIX + token;
            return redisTemplate.hasKey(key);
        } catch (Exception e) {
            logger.error("Error checking token blacklist", e);
            return false;
        }
    }
    
    /**
     * Validates JWT claims
     */
    private boolean validateJwtClaims(JwtUser user, String ipAddress) {
        try {
            // Validate user is active
            if (!user.isEnabled() || !user.isAccountNonExpired()) {
                return false;
            }
            
            // Additional claim validations would go here
            return true;
            
        } catch (Exception e) {
            logger.error("Error validating JWT claims", e);
            return false;
        }
    }
    
    /**
     * Generates a secure token value
     */
    private String generateSecureTokenValue() {
        byte[] tokenBytes = new byte[TOKEN_LENGTH];
        secureRandom.nextBytes(tokenBytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(tokenBytes);
    }
    
    /**
     * Stores security token in cache
     */
    private void storeSecurityToken(SecurityToken token) {
        try {
            String key = TOKEN_CACHE_PREFIX + token.getToken();
            
            // Store token data (would serialize to JSON in real implementation)
            Map<String, String> tokenData = new HashMap<>();
            tokenData.put("user_id", token.getUserId());
            tokenData.put("session_id", token.getSessionId());
            tokenData.put("purpose", token.getPurpose());
            tokenData.put("ip_address", token.getIpAddress());
            tokenData.put("issued_at", token.getIssuedAt().toString());
            tokenData.put("expires_at", token.getExpiresAt().toString());
            
            redisTemplate.opsForHash().putAll(key, tokenData);
            
            long ttlSeconds = Duration.between(Instant.now(), token.getExpiresAt()).getSeconds();
            redisTemplate.expire(key, ttlSeconds, TimeUnit.SECONDS);
            
        } catch (Exception e) {
            logger.error("Error storing security token", e);
            throw new RuntimeException("Token storage failed", e);
        }
    }
    
    /**
     * Retrieves security token from cache
     */
    private SecurityToken getSecurityToken(String tokenValue) {
        try {
            String key = TOKEN_CACHE_PREFIX + tokenValue;
            Map<Object, Object> tokenData = redisTemplate.opsForHash().entries(key);
            
            if (tokenData.isEmpty()) {
                return null;
            }
            
            SecurityToken token = new SecurityToken();
            token.setToken(tokenValue);
            token.setUserId((String) tokenData.get("user_id"));
            token.setSessionId((String) tokenData.get("session_id"));
            token.setPurpose((String) tokenData.get("purpose"));
            token.setIpAddress((String) tokenData.get("ip_address"));
            token.setIssuedAt(Instant.parse((String) tokenData.get("issued_at")));
            token.setExpiresAt(Instant.parse((String) tokenData.get("expires_at")));
            
            return token;
            
        } catch (Exception e) {
            logger.error("Error retrieving security token", e);
            return null;
        }
    }
    
    /**
     * Removes security token from cache
     */
    private void removeSecurityToken(String tokenValue) {
        try {
            String key = TOKEN_CACHE_PREFIX + tokenValue;
            redisTemplate.delete(key);
        } catch (Exception e) {
            logger.error("Error removing security token", e);
        }
    }
}