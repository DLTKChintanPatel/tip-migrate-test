// LINT_TAG SECURITY_INTRUSION_DETECTION_M9L8K7J6I5H4
package com.tiptech.tipqaweb.security.monitoring;

import com.tiptech.tipqaweb.security.audit.SecurityAuditLogger;
import com.tiptech.tipqaweb.security.ratelimit.RateLimitingService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Component;

import java.time.Duration;
import java.time.Instant;
import java.util.*;
import java.util.concurrent.TimeUnit;

/**
 * Advanced intrusion detection engine that analyzes security patterns
 * and automatically responds to potential threats
 */
@Component
public class IntrusionDetectionEngine {
    
    private static final Logger logger = LogManager.getLogger(IntrusionDetectionEngine.class);
    
    @Autowired
    private RedisTemplate<String, Object> redisTemplate;
    
    @Autowired
    private SecurityAuditLogger auditLogger;
    
    @Autowired
    private RateLimitingService rateLimitingService;
    
    @Autowired
    private SecurityMonitoringService monitoringService;
    
    private static final String IDS_PREFIX = "ids:";
    private static final String THREAT_SCORE_PREFIX = "threat_score:";
    private static final String ANOMALY_PREFIX = "anomaly:";
    
    // Threat scoring thresholds
    private static final int LOW_THREAT_THRESHOLD = 10;
    private static final int MEDIUM_THREAT_THRESHOLD = 25;
    private static final int HIGH_THREAT_THRESHOLD = 50;
    private static final int CRITICAL_THREAT_THRESHOLD = 75;
    
    /**
     * Analyzes security patterns and updates threat scores
     */
    public void analyzeSecurityPatterns() {
        try {
            logger.debug("Running intrusion detection analysis");
            
            // Analyze different threat vectors
            analyzeAuthenticationThreats();
            analyzeLockOperationThreats();
            analyzeWebSocketThreats();
            analyzeNetworkThreats();
            analyzeTimeBasedAnomalies();
            
            // Process threat scores and take actions
            processThreatScores();
            
        } catch (Exception e) {
            logger.error("Error during intrusion detection analysis", e);
        }
    }
    
    /**
     * Analyzes authentication-related threats
     */
    private void analyzeAuthenticationThreats() {
        try {
            // Look for brute force patterns
            Set<String> authKeys = redisTemplate.keys("security_monitor:auth:*");
            if (authKeys != null) {
                for (String key : authKeys) {
                    String ipAddress = key.substring(key.lastIndexOf(':') + 1);
                    analyzeAuthenticationThreat(ipAddress);
                }
            }
            
        } catch (Exception e) {
            logger.error("Error analyzing authentication threats", e);
        }
    }
    
    /**
     * Analyzes authentication threat for specific IP
     */
    private void analyzeAuthenticationThreat(String ipAddress) {
        try {
            String key = "security_monitor:auth:" + ipAddress;
            List<Object> attempts = redisTemplate.opsForList().range(key, 0, -1);
            
            if (attempts == null || attempts.isEmpty()) {
                return;
            }
            
            int threatScore = 0;
            Set<String> targetedUsers = new HashSet<>();
            int failedAttempts = 0;
            int totalAttempts = attempts.size();
            
            for (Object attempt : attempts) {
                String attemptStr = attempt.toString();
                
                // Count failed attempts
                if (attemptStr.contains("\"success\":false")) {
                    failedAttempts++;
                    threatScore += 2;
                }
                
                // Extract usernames (simplified)
                if (attemptStr.contains("\"username\":")) {
                    targetedUsers.add("user"); // Placeholder for actual extraction
                }
            }
            
            // Calculate threat score based on patterns
            if (failedAttempts > 5) {
                threatScore += 15; // Potential brute force
            }
            
            if (targetedUsers.size() > 3) {
                threatScore += 20; // User enumeration
            }
            
            if (totalAttempts > 20) {
                threatScore += 10; // High activity
            }
            
            // Check time distribution
            if (isRapidActivity(attempts)) {
                threatScore += 25; // Automated attack pattern
            }
            
            updateThreatScore(ipAddress, "AUTH", threatScore);
            
            if (threatScore >= MEDIUM_THREAT_THRESHOLD) {
                monitoringService.createSecurityAlert(
                    SecurityMonitoringService.AlertLevel.MEDIUM,
                    "AUTHENTICATION_THREAT_DETECTED",
                    "Authentication threat detected from IP: " + ipAddress + " (Score: " + threatScore + ")",
                    ipAddress,
                    Map.of("threat_score", String.valueOf(threatScore),
                           "failed_attempts", String.valueOf(failedAttempts),
                           "targeted_users", String.valueOf(targetedUsers.size()))
                );
            }
            
        } catch (Exception e) {
            logger.error("Error analyzing authentication threat for IP {}", ipAddress, e);
        }
    }
    
    /**
     * Analyzes lock operation threats
     */
    private void analyzeLockOperationThreats() {
        try {
            Set<String> lockKeys = redisTemplate.keys("security_monitor:locks:*");
            if (lockKeys != null) {
                for (String key : lockKeys) {
                    String userId = key.substring(key.lastIndexOf(':') + 1);
                    analyzeLockThreat(userId);
                }
            }
            
        } catch (Exception e) {
            logger.error("Error analyzing lock operation threats", e);
        }
    }
    
    /**
     * Analyzes lock threat for specific user
     */
    private void analyzeLockThreat(String userId) {
        try {
            String key = "security_monitor:locks:" + userId;
            List<Object> operations = redisTemplate.opsForList().range(key, 0, -1);
            
            if (operations == null || operations.isEmpty()) {
                return;
            }
            
            int threatScore = 0;
            Set<String> modules = new HashSet<>();
            int failedOperations = 0;
            
            for (Object operation : operations) {
                String opStr = operation.toString();
                
                if (opStr.contains("\"success\":false")) {
                    failedOperations++;
                    threatScore += 1;
                }
                
                // Extract module codes (simplified)
                if (opStr.contains("\"module_code\":")) {
                    modules.add("module"); // Placeholder
                }
            }
            
            // Threat scoring
            if (operations.size() > 50) {
                threatScore += 15; // Excessive lock operations
            }
            
            if (modules.size() > 5) {
                threatScore += 10; // Access to many modules
            }
            
            if (failedOperations > 10) {
                threatScore += 20; // Many failed operations
            }
            
            updateThreatScore(userId, "LOCK", threatScore);
            
            if (threatScore >= MEDIUM_THREAT_THRESHOLD) {
                monitoringService.createSecurityAlert(
                    SecurityMonitoringService.AlertLevel.MEDIUM,
                    "LOCK_OPERATION_THREAT_DETECTED",
                    "Lock operation threat detected for user: " + userId + " (Score: " + threatScore + ")",
                    userId,
                    Map.of("threat_score", String.valueOf(threatScore),
                           "total_operations", String.valueOf(operations.size()),
                           "failed_operations", String.valueOf(failedOperations))
                );
            }
            
        } catch (Exception e) {
            logger.error("Error analyzing lock threat for user {}", userId, e);
        }
    }
    
    /**
     * Analyzes WebSocket-related threats
     */
    private void analyzeWebSocketThreats() {
        try {
            Set<String> wsKeys = redisTemplate.keys("security_monitor:websocket:*");
            if (wsKeys != null) {
                for (String key : wsKeys) {
                    String ipAddress = key.substring(key.lastIndexOf(':') + 1);
                    analyzeWebSocketThreat(ipAddress);
                }
            }
            
        } catch (Exception e) {
            logger.error("Error analyzing WebSocket threats", e);
        }
    }
    
    /**
     * Analyzes WebSocket threat for specific IP
     */
    private void analyzeWebSocketThreat(String ipAddress) {
        try {
            String key = "security_monitor:websocket:" + ipAddress;
            List<Object> events = redisTemplate.opsForList().range(key, 0, -1);
            
            if (events == null || events.isEmpty()) {
                return;
            }
            
            int threatScore = 0;
            int connectionAttempts = 0;
            int failedConnections = 0;
            
            for (Object event : events) {
                String eventStr = event.toString();
                
                if (eventStr.contains("CONNECT")) {
                    connectionAttempts++;
                    if (eventStr.contains("\"success\":false")) {
                        failedConnections++;
                        threatScore += 3;
                    }
                }
            }
            
            // Threat scoring
            if (connectionAttempts > 10) {
                threatScore += 10; // Excessive connection attempts
            }
            
            if (failedConnections > 5) {
                threatScore += 20; // Many failed connections
            }
            
            if (events.size() > 100) {
                threatScore += 15; // High WebSocket activity
            }
            
            updateThreatScore(ipAddress, "WEBSOCKET", threatScore);
            
            if (threatScore >= MEDIUM_THREAT_THRESHOLD) {
                monitoringService.createSecurityAlert(
                    SecurityMonitoringService.AlertLevel.MEDIUM,
                    "WEBSOCKET_THREAT_DETECTED",
                    "WebSocket threat detected from IP: " + ipAddress + " (Score: " + threatScore + ")",
                    ipAddress,
                    Map.of("threat_score", String.valueOf(threatScore),
                           "connection_attempts", String.valueOf(connectionAttempts),
                           "failed_connections", String.valueOf(failedConnections))
                );
            }
            
        } catch (Exception e) {
            logger.error("Error analyzing WebSocket threat for IP {}", ipAddress, e);
        }
    }
    
    /**
     * Analyzes network-level threats
     */
    private void analyzeNetworkThreats() {
        try {
            // Analyze IP reputation and geolocation patterns
            analyzeIpReputationThreats();
            analyzeGeolocationAnomalies();
            
        } catch (Exception e) {
            logger.error("Error analyzing network threats", e);
        }
    }
    
    /**
     * Analyzes IP reputation threats
     */
    private void analyzeIpReputationThreats() {
        try {
            // Get all monitored IPs
            Set<String> allIps = new HashSet<>();
            
            // Collect IPs from all monitoring keys
            Set<String> authKeys = redisTemplate.keys("security_monitor:auth:*");
            if (authKeys != null) {
                for (String key : authKeys) {
                    allIps.add(key.substring(key.lastIndexOf(':') + 1));
                }
            }
            
            Set<String> wsKeys = redisTemplate.keys("security_monitor:websocket:*");
            if (wsKeys != null) {
                for (String key : wsKeys) {
                    allIps.add(key.substring(key.lastIndexOf(':') + 1));
                }
            }
            
            // Analyze each IP
            for (String ip : allIps) {
                analyzeIpReputation(ip);
            }
            
        } catch (Exception e) {
            logger.error("Error analyzing IP reputation threats", e);
        }
    }
    
    /**
     * Analyzes reputation for specific IP
     */
    private void analyzeIpReputation(String ipAddress) {
        try {
            int threatScore = 0;
            
            // Check if IP is already flagged as suspicious
            if (rateLimitingService.isSuspiciousIp(ipAddress)) {
                threatScore += 30;
            }
            
            // Check for known malicious patterns (placeholder for real IP reputation service)
            if (isKnownMaliciousIp(ipAddress)) {
                threatScore += 50;
            }
            
            // Check geographic location anomalies
            if (isGeographicAnomaly(ipAddress)) {
                threatScore += 15;
            }
            
            updateThreatScore(ipAddress, "IP_REPUTATION", threatScore);
            
            if (threatScore >= HIGH_THREAT_THRESHOLD) {
                monitoringService.createSecurityAlert(
                    SecurityMonitoringService.AlertLevel.HIGH,
                    "IP_REPUTATION_THREAT",
                    "High-risk IP detected: " + ipAddress + " (Score: " + threatScore + ")",
                    ipAddress,
                    Map.of("threat_score", String.valueOf(threatScore))
                );
                
                // Automatically flag suspicious IPs
                rateLimitingService.flagSuspiciousIp(ipAddress, Duration.ofHours(24),
                                                   "Flagged by intrusion detection system");
            }
            
        } catch (Exception e) {
            logger.error("Error analyzing IP reputation for {}", ipAddress, e);
        }
    }
    
    /**
     * Analyzes time-based anomalies
     */
    private void analyzeTimeBasedAnomalies() {
        try {
            // Analyze activity patterns outside normal business hours
            analyzeOffHoursActivity();
            
            // Analyze rapid-fire activities
            analyzeRapidActivityPatterns();
            
        } catch (Exception e) {
            logger.error("Error analyzing time-based anomalies", e);
        }
    }
    
    /**
     * Analyzes off-hours activity
     */
    private void analyzeOffHoursActivity() {
        try {
            int currentHour = java.time.LocalTime.now().getHour();
            boolean isOffHours = currentHour < 7 || currentHour > 19; // Outside 7 AM - 7 PM
            
            if (!isOffHours) {
                return; // Only analyze during off hours
            }
            
            // Check for unusual activity during off hours
            Set<String> allKeys = new HashSet<>();
            allKeys.addAll(redisTemplate.keys("security_monitor:*"));
            
            for (String key : allKeys) {
                if (hasRecentActivity(key)) {
                    String source = extractSourceFromKey(key);
                    
                    monitoringService.createSecurityAlert(
                        SecurityMonitoringService.AlertLevel.LOW,
                        "OFF_HOURS_ACTIVITY",
                        "Unusual activity detected during off hours from: " + source,
                        source,
                        Map.of("activity_time", java.time.LocalTime.now().toString())
                    );
                }
            }
            
        } catch (Exception e) {
            logger.error("Error analyzing off-hours activity", e);
        }
    }
    
    /**
     * Processes threat scores and takes automated actions
     */
    private void processThreatScores() {
        try {
            Set<String> scoreKeys = redisTemplate.keys(THREAT_SCORE_PREFIX + "*");
            if (scoreKeys != null) {
                for (String key : scoreKeys) {
                    processThreatScore(key);
                }
            }
            
        } catch (Exception e) {
            logger.error("Error processing threat scores", e);
        }
    }
    
    /**
     * Processes individual threat score and takes action
     */
    private void processThreatScore(String scoreKey) {
        try {
            String scoreStr = (String) redisTemplate.opsForValue().get(scoreKey);
            if (scoreStr == null) {
                return;
            }
            
            int totalScore = Integer.parseInt(scoreStr);
            String entity = scoreKey.substring(THREAT_SCORE_PREFIX.length());
            
            // Take automated actions based on threat level
            if (totalScore >= CRITICAL_THREAT_THRESHOLD) {
                handleCriticalThreat(entity, totalScore);
            } else if (totalScore >= HIGH_THREAT_THRESHOLD) {
                handleHighThreat(entity, totalScore);
            } else if (totalScore >= MEDIUM_THREAT_THRESHOLD) {
                handleMediumThreat(entity, totalScore);
            }
            
        } catch (Exception e) {
            logger.error("Error processing threat score for key {}", scoreKey, e);
        }
    }
    
    /**
     * Handles critical threats with immediate action
     */
    private void handleCriticalThreat(String entity, int score) {
        try {
            logger.warn("CRITICAL THREAT DETECTED: {} (Score: {})", entity, score);
            
            // Immediate blocking
            if (entity.contains(":")) {
                String[] parts = entity.split(":");
                if ("AUTH".equals(parts[1]) || "WEBSOCKET".equals(parts[1])) {
                    // This is an IP-based threat
                    rateLimitingService.flagSuspiciousIp(parts[0], Duration.ofDays(1),
                                                       "Critical threat detected by IDS");
                } else if ("LOCK".equals(parts[1])) {
                    // This is a user-based threat
                    rateLimitingService.blockUser(parts[0], Duration.ofHours(4),
                                                "Critical threat detected by IDS");
                }
            }
            
            monitoringService.createSecurityAlert(
                SecurityMonitoringService.AlertLevel.CRITICAL,
                "CRITICAL_THREAT_DETECTED",
                "Critical security threat detected for: " + entity + " (Score: " + score + ")",
                entity,
                Map.of("threat_score", String.valueOf(score), "action_taken", "immediate_block")
            );
            
        } catch (Exception e) {
            logger.error("Error handling critical threat", e);
        }
    }
    
    /**
     * Handles high threats with restrictive measures
     */
    private void handleHighThreat(String entity, int score) {
        try {
            logger.warn("HIGH THREAT DETECTED: {} (Score: {})", entity, score);
            
            if (entity.contains(":")) {
                String[] parts = entity.split(":");
                if ("AUTH".equals(parts[1]) || "WEBSOCKET".equals(parts[1])) {
                    rateLimitingService.flagSuspiciousIp(parts[0], Duration.ofHours(12),
                                                       "High threat detected by IDS");
                }
            }
            
            monitoringService.createSecurityAlert(
                SecurityMonitoringService.AlertLevel.HIGH,
                "HIGH_THREAT_DETECTED",
                "High security threat detected for: " + entity + " (Score: " + score + ")",
                entity,
                Map.of("threat_score", String.valueOf(score))
            );
            
        } catch (Exception e) {
            logger.error("Error handling high threat", e);
        }
    }
    
    /**
     * Handles medium threats with monitoring
     */
    private void handleMediumThreat(String entity, int score) {
        try {
            logger.info("MEDIUM THREAT DETECTED: {} (Score: {})", entity, score);
            
            monitoringService.createSecurityAlert(
                SecurityMonitoringService.AlertLevel.MEDIUM,
                "MEDIUM_THREAT_DETECTED",
                "Medium security threat detected for: " + entity + " (Score: " + score + ")",
                entity,
                Map.of("threat_score", String.valueOf(score))
            );
            
        } catch (Exception e) {
            logger.error("Error handling medium threat", e);
        }
    }
    
    /**
     * Updates threat score for an entity
     */
    private void updateThreatScore(String entity, String category, int score) {
        try {
            String key = THREAT_SCORE_PREFIX + entity + ":" + category;
            redisTemplate.opsForValue().set(key, String.valueOf(score), 
                                          Duration.ofHours(2).getSeconds(), TimeUnit.SECONDS);
            
            // Update total threat score
            String totalKey = THREAT_SCORE_PREFIX + entity + ":TOTAL";
            String totalStr = (String) redisTemplate.opsForValue().get(totalKey);
            int total = totalStr != null ? Integer.parseInt(totalStr) : 0;
            total += score;
            
            redisTemplate.opsForValue().set(totalKey, String.valueOf(total),
                                          Duration.ofHours(2).getSeconds(), TimeUnit.SECONDS);
            
        } catch (Exception e) {
            logger.error("Error updating threat score", e);
        }
    }
    
    // Helper methods
    private boolean isRapidActivity(List<Object> attempts) {
        // Placeholder for rapid activity detection
        return attempts.size() > 10;
    }
    
    private boolean isKnownMaliciousIp(String ipAddress) {
        // Placeholder for IP reputation lookup
        return false;
    }
    
    private boolean isGeographicAnomaly(String ipAddress) {
        // Placeholder for geographic anomaly detection
        return false;
    }
    
    private void analyzeGeolocationAnomalies() {
        // Placeholder for geolocation analysis
    }
    
    private void analyzeRapidActivityPatterns() {
        // Placeholder for rapid activity pattern analysis
    }
    
    private boolean hasRecentActivity(String key) {
        // Check if key has recent activity
        return redisTemplate.hasKey(key);
    }
    
    private String extractSourceFromKey(String key) {
        // Extract source identifier from monitoring key
        int lastColonIndex = key.lastIndexOf(':');
        return lastColonIndex > 0 ? key.substring(lastColonIndex + 1) : "unknown";
    }
}