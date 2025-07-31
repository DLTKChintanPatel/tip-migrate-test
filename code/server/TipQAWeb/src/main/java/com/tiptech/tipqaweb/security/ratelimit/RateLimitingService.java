// LINT_TAG SECURITY_RATE_LIMITING_H4G3F2E1D0C9
package com.tiptech.tipqaweb.security.ratelimit;

import com.tiptech.tipqaweb.security.audit.SecurityAuditLogger;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.Instant;
import java.util.concurrent.TimeUnit;
import java.util.HashMap;
import java.util.Map;

/**
 * Comprehensive rate limiting service for lock operations and API endpoints
 * with abuse prevention and automatic blocking capabilities
 */
@Service
public class RateLimitingService {
    
    private static final Logger logger = LogManager.getLogger(RateLimitingService.class);
    
    @Autowired
    private RedisTemplate<String, Object> redisTemplate;
    
    @Autowired
    private SecurityAuditLogger auditLogger;
    
    @Autowired
    private AbuseDetectionService abuseDetectionService;
    
    private static final String RATE_LIMIT_PREFIX = "rate_limit:";
    private static final String BLOCKED_USER_PREFIX = "blocked_user:";
    private static final String SUSPICIOUS_IP_PREFIX = "suspicious_ip:";
    
    // Rate limit configurations
    private static final Map<String, RateLimitConfig> RATE_LIMITS = new HashMap<>();
    
    static {
        // Lock operation limits
        RATE_LIMITS.put("LOCK_ACQUIRE", new RateLimitConfig(20, Duration.ofMinutes(1))); // 20 per minute
        RATE_LIMITS.put("LOCK_RELEASE", new RateLimitConfig(25, Duration.ofMinutes(1))); // 25 per minute
        RATE_LIMITS.put("LOCK_EXTEND", new RateLimitConfig(10, Duration.ofMinutes(1)));  // 10 per minute
        
        // WebSocket operation limits
        RATE_LIMITS.put("WEBSOCKET_CONNECT", new RateLimitConfig(5, Duration.ofMinutes(1))); // 5 connections per minute
        RATE_LIMITS.put("WEBSOCKET_MESSAGE", new RateLimitConfig(100, Duration.ofMinutes(1))); // 100 messages per minute
        
        // API endpoint limits
        RATE_LIMITS.put("API_GENERAL", new RateLimitConfig(1000, Duration.ofMinutes(1))); // 1000 requests per minute
        RATE_LIMITS.put("API_SENSITIVE", new RateLimitConfig(50, Duration.ofMinutes(1)));  // 50 sensitive operations per minute
        
        // Authentication limits
        RATE_LIMITS.put("AUTH_ATTEMPT", new RateLimitConfig(5, Duration.ofMinutes(5))); // 5 auth attempts per 5 minutes
        RATE_LIMITS.put("PASSWORD_RESET", new RateLimitConfig(3, Duration.ofHours(1))); // 3 password resets per hour
    }
    
    /**
     * Rate limit configuration
     */
    public static class RateLimitConfig {
        private final int maxRequests;
        private final Duration timeWindow;
        
        public RateLimitConfig(int maxRequests, Duration timeWindow) {
            this.maxRequests = maxRequests;
            this.timeWindow = timeWindow;
        }
        
        public int getMaxRequests() { return maxRequests; }
        public Duration getTimeWindow() { return timeWindow; }
    }
    
    /**
     * Rate limit result
     */
    public static class RateLimitResult {
        private final boolean allowed;
        private final int currentCount;
        private final int maxCount;
        private final long resetTimeSeconds;
        private final String reason;
        
        public RateLimitResult(boolean allowed, int currentCount, int maxCount, long resetTimeSeconds, String reason) {
            this.allowed = allowed;
            this.currentCount = currentCount;
            this.maxCount = maxCount;
            this.resetTimeSeconds = resetTimeSeconds;
            this.reason = reason;
        }
        
        public boolean isAllowed() { return allowed; }
        public int getCurrentCount() { return currentCount; }
        public int getMaxCount() { return maxCount; }
        public long getResetTimeSeconds() { return resetTimeSeconds; }
        public String getReason() { return reason; }
    }
    
    /**
     * Checks if an operation is allowed for a user
     */
    public RateLimitResult checkRateLimit(String operation, String userId, String ipAddress) {
        try {
            // Check if user is blocked
            if (isUserBlocked(userId)) {
                auditLogger.logRateLimitExceeded(userId, ipAddress, operation, -1, -1);
                return new RateLimitResult(false, -1, -1, -1, "User is blocked");
            }
            
            // Check if IP is suspicious
            if (isSuspiciousIp(ipAddress)) {
                auditLogger.logRateLimitExceeded(userId, ipAddress, operation, -1, -1);
                return new RateLimitResult(false, -1, -1, -1, "IP address is flagged as suspicious");
            }
            
            RateLimitConfig config = RATE_LIMITS.get(operation);
            if (config == null) {
                logger.warn("No rate limit configuration found for operation: {}", operation);
                return new RateLimitResult(true, 0, Integer.MAX_VALUE, -1, "No rate limit configured");
            }
            
            // Check user-specific rate limit
            RateLimitResult userResult = checkUserRateLimit(operation, userId, config);
            if (!userResult.isAllowed()) {
                auditLogger.logRateLimitExceeded(userId, ipAddress, operation, 
                                                userResult.getCurrentCount(), userResult.getMaxCount());
                
                // Check for abuse patterns
                abuseDetectionService.recordRateLimitViolation(userId, ipAddress, operation);
                
                return userResult;
            }
            
            // Check IP-specific rate limit (more restrictive)
            RateLimitResult ipResult = checkIpRateLimit(operation, ipAddress, config);
            if (!ipResult.isAllowed()) {
                auditLogger.logRateLimitExceeded(userId, ipAddress, operation, 
                                                ipResult.getCurrentCount(), ipResult.getMaxCount());
                
                // Flag IP as suspicious if it exceeds limits frequently
                abuseDetectionService.recordIpRateLimitViolation(ipAddress, operation);
                
                return ipResult;
            }
            
            return userResult; // Return the more specific result
            
        } catch (Exception e) {
            logger.error("Error checking rate limit for operation {} by user {}", operation, userId, e);
            // Fail open - allow the operation but log the error
            return new RateLimitResult(true, 0, Integer.MAX_VALUE, -1, "Rate limit check failed");
        }
    }
    
    /**
     * Records a successful operation (increments counters)
     */
    public void recordOperation(String operation, String userId, String ipAddress) {
        try {
            RateLimitConfig config = RATE_LIMITS.get(operation);
            if (config == null) {
                return;
            }
            
            long windowSeconds = config.getTimeWindow().getSeconds();
            
            // Increment user counter
            String userKey = RATE_LIMIT_PREFIX + "user:" + userId + ":" + operation;
            redisTemplate.opsForValue().increment(userKey);
            redisTemplate.expire(userKey, windowSeconds, TimeUnit.SECONDS);
            
            // Increment IP counter (with stricter limits)
            String ipKey = RATE_LIMIT_PREFIX + "ip:" + ipAddress + ":" + operation;
            redisTemplate.opsForValue().increment(ipKey);
            redisTemplate.expire(ipKey, windowSeconds, TimeUnit.SECONDS);
            
        } catch (Exception e) {
            logger.error("Error recording operation {} for user {}", operation, userId, e);
        }
    }
    
    /**
     * Checks user-specific rate limit
     */
    private RateLimitResult checkUserRateLimit(String operation, String userId, RateLimitConfig config) {
        String key = RATE_LIMIT_PREFIX + "user:" + userId + ":" + operation;
        return performRateLimitCheck(key, config);
    }
    
    /**
     * Checks IP-specific rate limit (more restrictive)
     */
    private RateLimitResult checkIpRateLimit(String operation, String ipAddress, RateLimitConfig config) {
        String key = RATE_LIMIT_PREFIX + "ip:" + ipAddress + ":" + operation;
        // IP limits are more restrictive - reduce max requests by 50%
        RateLimitConfig restrictiveConfig = new RateLimitConfig(
            Math.max(1, config.getMaxRequests() / 2), 
            config.getTimeWindow()
        );
        return performRateLimitCheck(key, restrictiveConfig);
    }
    
    /**
     * Performs the actual rate limit check
     */
    private RateLimitResult performRateLimitCheck(String key, RateLimitConfig config) {
        try {
            String countStr = (String) redisTemplate.opsForValue().get(key);
            int currentCount = countStr != null ? Integer.parseInt(countStr) : 0;
            
            long ttl = redisTemplate.getExpire(key, TimeUnit.SECONDS);
            if (ttl == -1 && currentCount > 0) {
                // Key exists but no TTL - reset it
                redisTemplate.expire(key, config.getTimeWindow().getSeconds(), TimeUnit.SECONDS);
                ttl = config.getTimeWindow().getSeconds();
            }
            
            boolean allowed = currentCount < config.getMaxRequests();
            long resetTime = ttl > 0 ? Instant.now().getEpochSecond() + ttl : -1;
            
            return new RateLimitResult(allowed, currentCount, config.getMaxRequests(), 
                                     resetTime, allowed ? "OK" : "Rate limit exceeded");
            
        } catch (Exception e) {
            logger.error("Error performing rate limit check for key: {}", key, e);
            return new RateLimitResult(true, 0, config.getMaxRequests(), -1, "Check failed");
        }
    }
    
    /**
     * Blocks a user temporarily
     */
    public void blockUser(String userId, Duration blockDuration, String reason) {
        try {
            String key = BLOCKED_USER_PREFIX + userId;
            redisTemplate.opsForValue().set(key, reason, blockDuration.getSeconds(), TimeUnit.SECONDS);
            
            logger.warn("User {} blocked for {} seconds. Reason: {}", userId, blockDuration.getSeconds(), reason);
            auditLogger.logSecurityViolation("USER_BLOCKED", userId, null, 
                                            "User blocked for " + blockDuration.getSeconds() + " seconds: " + reason, 
                                            Map.of("block_duration", String.valueOf(blockDuration.getSeconds())));
            
        } catch (Exception e) {
            logger.error("Error blocking user: {}", userId, e);
        }
    }
    
    /**
     * Checks if a user is currently blocked
     */
    public boolean isUserBlocked(String userId) {
        try {
            String key = BLOCKED_USER_PREFIX + userId;
            return redisTemplate.hasKey(key);
        } catch (Exception e) {
            logger.error("Error checking if user is blocked: {}", userId, e);
            return false;
        }
    }
    
    /**
     * Flags an IP address as suspicious
     */
    public void flagSuspiciousIp(String ipAddress, Duration flagDuration, String reason) {
        try {
            String key = SUSPICIOUS_IP_PREFIX + ipAddress;
            redisTemplate.opsForValue().set(key, reason, flagDuration.getSeconds(), TimeUnit.SECONDS);
            
            logger.warn("IP {} flagged as suspicious for {} seconds. Reason: {}", 
                       ipAddress, flagDuration.getSeconds(), reason);
            auditLogger.logSecurityViolation("IP_FLAGGED_SUSPICIOUS", null, ipAddress, 
                                            "IP flagged as suspicious: " + reason, 
                                            Map.of("flag_duration", String.valueOf(flagDuration.getSeconds())));
            
        } catch (Exception e) {
            logger.error("Error flagging suspicious IP: {}", ipAddress, e);
        }
    }
    
    /**
     * Checks if an IP address is flagged as suspicious
     */
    public boolean isSuspiciousIp(String ipAddress) {
        try {
            String key = SUSPICIOUS_IP_PREFIX + ipAddress;
            return redisTemplate.hasKey(key);
        } catch (Exception e) {
            logger.error("Error checking if IP is suspicious: {}", ipAddress, e);
            return false;
        }
    }
    
    /**
     * Gets current rate limit status for a user and operation
     */
    public Map<String, Object> getRateLimitStatus(String operation, String userId) {
        Map<String, Object> status = new HashMap<>();
        
        try {
            RateLimitConfig config = RATE_LIMITS.get(operation);
            if (config == null) {
                status.put("configured", false);
                return status;
            }
            
            String userKey = RATE_LIMIT_PREFIX + "user:" + userId + ":" + operation;
            String countStr = (String) redisTemplate.opsForValue().get(userKey);
            int currentCount = countStr != null ? Integer.parseInt(countStr) : 0;
            long ttl = redisTemplate.getExpire(userKey, TimeUnit.SECONDS);
            
            status.put("configured", true);
            status.put("operation", operation);
            status.put("currentCount", currentCount);
            status.put("maxCount", config.getMaxRequests());
            status.put("remaining", Math.max(0, config.getMaxRequests() - currentCount));
            status.put("resetInSeconds", ttl);
            status.put("blocked", isUserBlocked(userId));
            
        } catch (Exception e) {
            logger.error("Error getting rate limit status for user {} operation {}", userId, operation, e);
            status.put("error", true);
        }
        
        return status;
    }
}