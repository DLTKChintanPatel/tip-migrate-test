// LINT_TAG SECURITY_ABUSE_DETECTION_I3H2G1F0E9D8
package com.tiptech.tipqaweb.security.ratelimit;

import com.tiptech.tipqaweb.security.audit.SecurityAuditLogger;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.Instant;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.TimeUnit;

/**
 * Advanced abuse detection service that identifies suspicious patterns and automatically
 * takes protective actions
 */
@Service
public class AbuseDetectionService {
    
    private static final Logger logger = LogManager.getLogger(AbuseDetectionService.class);
    
    @Autowired
    private RedisTemplate<String, Object> redisTemplate;
    
    @Autowired
    private SecurityAuditLogger auditLogger;
    
    @Autowired
    private RateLimitingService rateLimitingService;
    
    private static final String ABUSE_PATTERN_PREFIX = "abuse_pattern:";
    private static final String VIOLATION_COUNT_PREFIX = "violation_count:";
    
    // Abuse detection thresholds
    private static final int MAX_RATE_LIMIT_VIOLATIONS = 5; // Block user after 5 violations
    private static final int MAX_IP_VIOLATIONS = 10; // Flag IP after 10 violations
    private static final Duration VIOLATION_WINDOW = Duration.ofMinutes(15);
    private static final Duration BLOCK_DURATION = Duration.ofHours(1);
    private static final Duration IP_FLAG_DURATION = Duration.ofHours(24);
    
    /**
     * Records a rate limit violation for a user
     */
    public void recordRateLimitViolation(String userId, String ipAddress, String operation) {
        try {
            String userKey = VIOLATION_COUNT_PREFIX + "user:" + userId;
            String ipKey = VIOLATION_COUNT_PREFIX + "ip:" + ipAddress;
            
            // Increment violation counters
            long userViolations = redisTemplate.opsForValue().increment(userKey);
            long ipViolations = redisTemplate.opsForValue().increment(ipKey);
            
            // Set expiration if this is the first violation
            if (userViolations == 1) {
                redisTemplate.expire(userKey, VIOLATION_WINDOW.getSeconds(), TimeUnit.SECONDS);
            }
            if (ipViolations == 1) {
                redisTemplate.expire(ipKey, VIOLATION_WINDOW.getSeconds(), TimeUnit.SECONDS);
            }
            
            // Check if user should be blocked
            if (userViolations >= MAX_RATE_LIMIT_VIOLATIONS) {
                blockAbusiveUser(userId, ipAddress, operation, userViolations);
            }
            
            // Check if IP should be flagged
            if (ipViolations >= MAX_IP_VIOLATIONS) {
                flagAbusiveIp(ipAddress, operation, ipViolations);
            }
            
            // Detect advanced abuse patterns
            detectAdvancedAbusePatterns(userId, ipAddress, operation);
            
        } catch (Exception e) {
            logger.error("Error recording rate limit violation for user {}", userId, e);
        }
    }
    
    /**
     * Records an IP-specific rate limit violation
     */
    public void recordIpRateLimitViolation(String ipAddress, String operation) {
        try {
            String key = VIOLATION_COUNT_PREFIX + "ip:" + ipAddress + ":" + operation;
            long violations = redisTemplate.opsForValue().increment(key);
            
            if (violations == 1) {
                redisTemplate.expire(key, VIOLATION_WINDOW.getSeconds(), TimeUnit.SECONDS);
            }
            
            // Flag IP if too many violations for specific operation
            if (violations >= 3) { // Lower threshold for operation-specific violations
                flagAbusiveIp(ipAddress, operation + " abuse", violations);
            }
            
        } catch (Exception e) {
            logger.error("Error recording IP rate limit violation for IP {}", ipAddress, e);
        }
    }
    
    /**
     * Blocks an abusive user
     */
    private void blockAbusiveUser(String userId, String ipAddress, String operation, long violationCount) {
        String reason = String.format("Excessive rate limit violations (%d) for operation: %s", 
                                     violationCount, operation);
        
        rateLimitingService.blockUser(userId, BLOCK_DURATION, reason);
        
        // Also flag the IP as suspicious
        rateLimitingService.flagSuspiciousIp(ipAddress, IP_FLAG_DURATION, 
                                           "Associated with blocked user: " + userId);
        
        logger.warn("User {} blocked due to abuse pattern. Violations: {}, Operation: {}", 
                   userId, violationCount, operation);
        
        auditLogger.logSecurityViolation("ABUSE_DETECTION_USER_BLOCKED", userId, ipAddress, reason,
                                        Map.of("violation_count", String.valueOf(violationCount),
                                              "operation", operation,
                                              "block_duration_hours", String.valueOf(BLOCK_DURATION.toHours())));
    }
    
    /**
     * Flags an abusive IP address
     */
    private void flagAbusiveIp(String ipAddress, String operation, long violationCount) {
        String reason = String.format("Excessive violations (%d) for operation: %s", 
                                     violationCount, operation);
        
        rateLimitingService.flagSuspiciousIp(ipAddress, IP_FLAG_DURATION, reason);
        
        logger.warn("IP {} flagged as suspicious due to abuse pattern. Violations: {}, Operation: {}", 
                   ipAddress, violationCount, operation);
        
        auditLogger.logSecurityViolation("ABUSE_DETECTION_IP_FLAGGED", null, ipAddress, reason,
                                        Map.of("violation_count", String.valueOf(violationCount),
                                              "operation", operation,
                                              "flag_duration_hours", String.valueOf(IP_FLAG_DURATION.toHours())));
    }
    
    /**
     * Detects advanced abuse patterns
     */
    private void detectAdvancedAbusePatterns(String userId, String ipAddress, String operation) {
        try {
            // Pattern 1: Rapid sequential violations
            detectRapidSequentialViolations(userId, ipAddress);
            
            // Pattern 2: Distributed attack from single IP
            detectDistributedAttack(ipAddress);
            
            // Pattern 3: User hopping across IPs
            detectUserIpHopping(userId, ipAddress);
            
            // Pattern 4: Coordinated attacks
            detectCoordinatedAttacks(ipAddress, operation);
            
        } catch (Exception e) {
            logger.error("Error detecting advanced abuse patterns", e);
        }
    }
    
    /**
     * Detects rapid sequential violations
     */
    private void detectRapidSequentialViolations(String userId, String ipAddress) {
        String key = ABUSE_PATTERN_PREFIX + "rapid:" + userId;
        String timestampKey = key + ":timestamps";
        
        long currentTime = Instant.now().getEpochSecond();
        
        // Add current timestamp to sorted set
        redisTemplate.opsForZSet().add(timestampKey, String.valueOf(currentTime), currentTime);
        
        // Remove old timestamps (older than 1 minute)
        redisTemplate.opsForZSet().removeRangeByScore(timestampKey, 0, currentTime - 60);
        redisTemplate.expire(timestampKey, 300, TimeUnit.SECONDS); // Keep for 5 minutes
        
        // Check if there are more than 3 violations in the last minute
        Long recentViolations = redisTemplate.opsForZSet().count(timestampKey, currentTime - 60, currentTime);
        
        if (recentViolations != null && recentViolations >= 3) {
            logger.warn("Rapid sequential violations detected for user {} from IP {}", userId, ipAddress);
            auditLogger.logSecurityViolation("RAPID_SEQUENTIAL_VIOLATIONS", userId, ipAddress,
                                            "User generated " + recentViolations + " violations in 1 minute",
                                            Map.of("violations_per_minute", String.valueOf(recentViolations)));
            
            // Increase block duration for rapid violations
            rateLimitingService.blockUser(userId, Duration.ofHours(2), 
                                        "Rapid sequential violations detected");
        }
    }
    
    /**
     * Detects distributed attacks from single IP
     */
    private void detectDistributedAttack(String ipAddress) {
        String key = ABUSE_PATTERN_PREFIX + "distributed:" + ipAddress;
        String userSetKey = key + ":users";
        
        // This would track unique users from this IP
        // Implementation would maintain a set of user IDs that violated rules from this IP
        Long uniqueUsers = redisTemplate.opsForSet().size(userSetKey);
        
        if (uniqueUsers != null && uniqueUsers >= 5) { // 5 or more different users from same IP
            logger.warn("Distributed attack pattern detected from IP {}", ipAddress);
            auditLogger.logSecurityViolation("DISTRIBUTED_ATTACK_DETECTED", null, ipAddress,
                                            "Multiple users (" + uniqueUsers + ") violating rules from same IP",
                                            Map.of("unique_violating_users", String.valueOf(uniqueUsers)));
            
            // Flag IP for longer duration
            rateLimitingService.flagSuspiciousIp(ipAddress, Duration.ofDays(1), 
                                               "Distributed attack pattern detected");
        }
    }
    
    /**
     * Detects user hopping across multiple IPs
     */
    private void detectUserIpHopping(String userId, String ipAddress) {
        String key = ABUSE_PATTERN_PREFIX + "iphop:" + userId;
        String ipSetKey = key + ":ips";
        
        // Add current IP to user's IP set
        redisTemplate.opsForSet().add(ipSetKey, ipAddress);
        redisTemplate.expire(ipSetKey, Duration.ofHours(1).getSeconds(), TimeUnit.SECONDS);
        
        Long uniqueIps = redisTemplate.opsForSet().size(ipSetKey);
        
        if (uniqueIps != null && uniqueIps >= 4) { // User from 4+ different IPs in 1 hour
            logger.warn("IP hopping pattern detected for user {}", userId);
            auditLogger.logSecurityViolation("IP_HOPPING_DETECTED", userId, ipAddress,
                                            "User accessing from " + uniqueIps + " different IPs in 1 hour",
                                            Map.of("unique_ips_used", String.valueOf(uniqueIps)));
            
            // Block user with extended duration
            rateLimitingService.blockUser(userId, Duration.ofHours(4), 
                                        "IP hopping abuse pattern detected");
        }
    }
    
    /**
     * Detects coordinated attacks (multiple IPs targeting same operation)
     */
    private void detectCoordinatedAttacks(String ipAddress, String operation) {
        String key = ABUSE_PATTERN_PREFIX + "coordinated:" + operation;
        String ipSetKey = key + ":ips";
        
        // Add IP to operation's violating IP set
        redisTemplate.opsForSet().add(ipSetKey, ipAddress);
        redisTemplate.expire(ipSetKey, Duration.ofMinutes(10).getSeconds(), TimeUnit.SECONDS);
        
        Long attackingIps = redisTemplate.opsForSet().size(ipSetKey);
        
        if (attackingIps != null && attackingIps >= 3) { // 3+ IPs attacking same operation
            logger.warn("Coordinated attack detected on operation {} from {} IPs", operation, attackingIps);
            auditLogger.logSecurityViolation("COORDINATED_ATTACK_DETECTED", null, ipAddress,
                                            "Coordinated attack on " + operation + " from " + attackingIps + " IPs",
                                            Map.of("operation", operation,
                                                  "attacking_ips", String.valueOf(attackingIps)));
            
            // Flag all attacking IPs
            redisTemplate.opsForSet().members(ipSetKey).forEach(ip -> {
                if (ip instanceof String) {
                    rateLimitingService.flagSuspiciousIp((String) ip, Duration.ofHours(6), 
                                                       "Part of coordinated attack on " + operation);
                }
            });
        }
    }
    
    /**
     * Gets abuse statistics for monitoring
     */
    public Map<String, Object> getAbuseStatistics() {
        Map<String, Object> stats = new HashMap<>();
        
        try {
            // Count blocked users
            long blockedUsers = redisTemplate.keys("blocked_user:*").size();
            
            // Count suspicious IPs
            long suspiciousIps = redisTemplate.keys("suspicious_ip:*").size();
            
            // Count recent violations
            long recentViolations = redisTemplate.keys("violation_count:*").size();
            
            stats.put("blocked_users", blockedUsers);
            stats.put("suspicious_ips", suspiciousIps);
            stats.put("recent_violations", recentViolations);
            stats.put("timestamp", Instant.now().toString());
            
        } catch (Exception e) {
            logger.error("Error getting abuse statistics", e);
            stats.put("error", "Failed to retrieve statistics");
        }
        
        return stats;
    }
}