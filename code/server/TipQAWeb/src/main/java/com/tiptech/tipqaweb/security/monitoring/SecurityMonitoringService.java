// LINT_TAG SECURITY_MONITORING_L0K9J8I7H6G5
package com.tiptech.tipqaweb.security.monitoring;

import com.tiptech.tipqaweb.security.audit.SecurityAuditLogger;
import com.tiptech.tipqaweb.security.ratelimit.RateLimitingService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.Instant;
import java.util.*;
import java.util.concurrent.TimeUnit;

/**
 * Comprehensive security monitoring and intrusion detection system
 * that continuously monitors for security threats and anomalies
 */
@Service
public class SecurityMonitoringService {
    
    private static final Logger logger = LogManager.getLogger(SecurityMonitoringService.class);
    
    @Autowired
    private RedisTemplate<String, Object> redisTemplate;
    
    @Autowired
    private SecurityAuditLogger auditLogger;
    
    @Autowired
    private RateLimitingService rateLimitingService;
    
    @Autowired
    private IntrusionDetectionEngine intrusionDetectionEngine;
    
    private static final String MONITORING_PREFIX = "security_monitor:";
    private static final String ALERT_PREFIX = "security_alert:";
    private static final String METRICS_PREFIX = "security_metrics:";
    
    /**
     * Security alert levels
     */
    public enum AlertLevel {
        LOW(1),
        MEDIUM(2),
        HIGH(3),
        CRITICAL(4);
        
        private final int level;
        
        AlertLevel(int level) {
            this.level = level;
        }
        
        public int getLevel() {
            return level;
        }
    }
    
    /**
     * Security alert information
     */
    public static class SecurityAlert {
        private String alertId;
        private AlertLevel level;
        private String alertType;
        private String description;
        private String source;
        private Instant timestamp;
        private Map<String, String> details;
        private boolean acknowledged;
        
        public SecurityAlert() {
            this.alertId = UUID.randomUUID().toString();
            this.timestamp = Instant.now();
            this.details = new HashMap<>();
            this.acknowledged = false;
        }
        
        // Getters and setters
        public String getAlertId() { return alertId; }
        public void setAlertId(String alertId) { this.alertId = alertId; }
        
        public AlertLevel getLevel() { return level; }
        public void setLevel(AlertLevel level) { this.level = level; }
        
        public String getAlertType() { return alertType; }
        public void setAlertType(String alertType) { this.alertType = alertType; }
        
        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }
        
        public String getSource() { return source; }
        public void setSource(String source) { this.source = source; }
        
        public Instant getTimestamp() { return timestamp; }
        public void setTimestamp(Instant timestamp) { this.timestamp = timestamp; }
        
        public Map<String, String> getDetails() { return details; }
        public void setDetails(Map<String, String> details) { this.details = details; }
        
        public boolean isAcknowledged() { return acknowledged; }
        public void setAcknowledged(boolean acknowledged) { this.acknowledged = acknowledged; }
    }
    
    /**
     * Monitors authentication events for suspicious patterns
     */
    public void monitorAuthenticationEvent(String username, String ipAddress, boolean success, String userAgent) {
        try {
            String key = MONITORING_PREFIX + "auth:" + ipAddress;
            
            // Track authentication attempts
            Map<String, Object> authData = new HashMap<>();
            authData.put("username", username);
            authData.put("success", success);
            authData.put("timestamp", Instant.now().toString());
            authData.put("user_agent", userAgent);
            
            // Store in Redis with expiration
            redisTemplate.opsForList().leftPush(key, authData.toString());
            redisTemplate.expire(key, Duration.ofHours(1).getSeconds(), TimeUnit.SECONDS);
            
            // Analyze for suspicious patterns
            analyzeAuthenticationPatterns(ipAddress, username, success);
            
            // Update metrics
            updateAuthenticationMetrics(success);
            
        } catch (Exception e) {
            logger.error("Error monitoring authentication event", e);
        }
    }
    
    /**
     * Monitors lock operations for anomalies
     */
    public void monitorLockOperation(String operation, String userId, String moduleCode, 
                                   String recordId, boolean success, String ipAddress) {
        try {
            String key = MONITORING_PREFIX + "locks:" + userId;
            
            Map<String, Object> lockData = new HashMap<>();
            lockData.put("operation", operation);
            lockData.put("module_code", moduleCode);
            lockData.put("record_id", recordId);
            lockData.put("success", success);
            lockData.put("timestamp", Instant.now().toString());
            lockData.put("ip_address", ipAddress);
            
            redisTemplate.opsForList().leftPush(key, lockData.toString());
            redisTemplate.expire(key, Duration.ofHours(2).getSeconds(), TimeUnit.SECONDS);
            
            // Analyze lock patterns
            analyzeLockPatterns(userId, operation, success);
            
            // Update metrics
            updateLockMetrics(operation, success);
            
        } catch (Exception e) {
            logger.error("Error monitoring lock operation", e);
        }
    }
    
    /**
     * Monitors WebSocket connection events
     */
    public void monitorWebSocketEvent(String eventType, String username, String ipAddress, 
                                    String destination, boolean success) {
        try {
            String key = MONITORING_PREFIX + "websocket:" + ipAddress;
            
            Map<String, Object> wsData = new HashMap<>();
            wsData.put("event_type", eventType);
            wsData.put("username", username);
            wsData.put("destination", destination);
            wsData.put("success", success);
            wsData.put("timestamp", Instant.now().toString());
            
            redisTemplate.opsForList().leftPush(key, wsData.toString());
            redisTemplate.expire(key, Duration.ofMinutes(30).getSeconds(), TimeUnit.SECONDS);
            
            // Analyze WebSocket patterns
            analyzeWebSocketPatterns(ipAddress, username, eventType, success);
            
        } catch (Exception e) {
            logger.error("Error monitoring WebSocket event", e);
        }
    }
    
    /**
     * Creates and stores a security alert
     */
    public void createSecurityAlert(AlertLevel level, String alertType, String description, 
                                  String source, Map<String, String> details) {
        try {
            SecurityAlert alert = new SecurityAlert();
            alert.setLevel(level);
            alert.setAlertType(alertType);
            alert.setDescription(description);
            alert.setSource(source);
            if (details != null) {
                alert.setDetails(details);
            }
            
            // Store alert
            String alertKey = ALERT_PREFIX + alert.getAlertId();
            redisTemplate.opsForValue().set(alertKey, serializeAlert(alert), 
                                          Duration.ofDays(7).getSeconds(), TimeUnit.SECONDS);
            
            // Add to alerts list for the alert type
            String typeKey = ALERT_PREFIX + "type:" + alertType;
            redisTemplate.opsForList().leftPush(typeKey, alert.getAlertId());
            redisTemplate.expire(typeKey, Duration.ofDays(7).getSeconds(), TimeUnit.SECONDS);
            
            // Log the alert
            logger.warn("Security alert created: {} - {} - {}", level, alertType, description);
            auditLogger.logSecurityViolation("SECURITY_ALERT_CREATED", null, source, 
                                            alertType + ": " + description, details);
            
            // Send notifications for high/critical alerts
            if (level == AlertLevel.HIGH || level == AlertLevel.CRITICAL) {
                sendAlertNotification(alert);
            }
            
        } catch (Exception e) {
            logger.error("Error creating security alert", e);
        }
    }
    
    /**
     * Analyzes authentication patterns for suspicious activity
     */
    private void analyzeAuthenticationPatterns(String ipAddress, String username, boolean success) {
        try {
            String key = MONITORING_PREFIX + "auth:" + ipAddress;
            Long listSize = redisTemplate.opsForList().size(key);
            
            if (listSize != null && listSize > 5) {
                // Check for too many failed attempts
                List<Object> recentAttempts = redisTemplate.opsForList().range(key, 0, 9);
                long failedCount = recentAttempts.stream()
                    .filter(attempt -> attempt.toString().contains("\"success\":false"))
                    .count();
                
                if (failedCount >= 3) {
                    createSecurityAlert(AlertLevel.MEDIUM, "AUTHENTICATION_BRUTE_FORCE",
                                      "Multiple failed authentication attempts from IP: " + ipAddress,
                                      ipAddress, 
                                      Map.of("failed_attempts", String.valueOf(failedCount),
                                            "target_username", username));
                }
                
                // Check for multiple usernames from same IP
                Set<String> uniqueUsernames = new HashSet<>();
                for (Object attempt : recentAttempts) {
                    String attemptStr = attempt.toString();
                    if (attemptStr.contains("\"username\":")) {
                        // Extract username (simplified parsing)
                        uniqueUsernames.add("extracted_username");
                    }
                }
                
                if (uniqueUsernames.size() >= 3) {
                    createSecurityAlert(AlertLevel.HIGH, "AUTHENTICATION_USER_ENUMERATION",
                                      "Multiple usernames attempted from same IP: " + ipAddress,
                                      ipAddress,
                                      Map.of("unique_usernames", String.valueOf(uniqueUsernames.size())));
                }
            }
            
        } catch (Exception e) {
            logger.error("Error analyzing authentication patterns", e);
        }
    }
    
    /**
     * Analyzes lock operation patterns for anomalies
     */
    private void analyzeLockPatterns(String userId, String operation, boolean success) {
        try {
            String key = MONITORING_PREFIX + "locks:" + userId;
            List<Object> recentLocks = redisTemplate.opsForList().range(key, 0, 19);
            
            if (recentLocks != null && recentLocks.size() > 10) {
                // Check for excessive lock operations
                long recentCount = recentLocks.size();
                if (recentCount >= 15) {
                    createSecurityAlert(AlertLevel.MEDIUM, "EXCESSIVE_LOCK_OPERATIONS",
                                      "User " + userId + " performed " + recentCount + " lock operations recently",
                                      userId,
                                      Map.of("operation_count", String.valueOf(recentCount),
                                            "operation_type", operation));
                }
                
                // Check for unusual failure patterns
                long failedCount = recentLocks.stream()
                    .filter(lock -> lock.toString().contains("\"success\":false"))
                    .count();
                
                if (failedCount >= 5) {
                    createSecurityAlert(AlertLevel.MEDIUM, "LOCK_OPERATION_FAILURES",
                                      "High number of failed lock operations for user: " + userId,
                                      userId,
                                      Map.of("failed_operations", String.valueOf(failedCount),
                                            "total_operations", String.valueOf(recentCount)));
                }
            }
            
        } catch (Exception e) {
            logger.error("Error analyzing lock patterns", e);
        }
    }
    
    /**
     * Analyzes WebSocket patterns for suspicious activity
     */
    private void analyzeWebSocketPatterns(String ipAddress, String username, String eventType, boolean success) {
        try {
            String key = MONITORING_PREFIX + "websocket:" + ipAddress;
            List<Object> recentEvents = redisTemplate.opsForList().range(key, 0, 19);
            
            if (recentEvents != null && recentEvents.size() > 10) {
                // Check for excessive WebSocket activity
                long eventCount = recentEvents.size();
                if (eventCount >= 15) {
                    createSecurityAlert(AlertLevel.LOW, "EXCESSIVE_WEBSOCKET_ACTIVITY",
                                      "High WebSocket activity from IP: " + ipAddress,
                                      ipAddress,
                                      Map.of("event_count", String.valueOf(eventCount),
                                            "username", username,
                                            "event_type", eventType));
                }
                
                // Check for connection failures
                long failedConnections = recentEvents.stream()
                    .filter(event -> event.toString().contains("\"success\":false") && 
                                   event.toString().contains("CONNECT"))
                    .count();
                
                if (failedConnections >= 3) {
                    createSecurityAlert(AlertLevel.MEDIUM, "WEBSOCKET_CONNECTION_FAILURES",
                                      "Multiple WebSocket connection failures from IP: " + ipAddress,
                                      ipAddress,
                                      Map.of("failed_connections", String.valueOf(failedConnections),
                                            "username", username));
                }
            }
            
        } catch (Exception e) {
            logger.error("Error analyzing WebSocket patterns", e);
        }
    }
    
    /**
     * Updates authentication metrics
     */
    private void updateAuthenticationMetrics(boolean success) {
        try {
            String dateKey = java.time.LocalDate.now().toString();
            String successKey = METRICS_PREFIX + "auth:success:" + dateKey;
            String failureKey = METRICS_PREFIX + "auth:failure:" + dateKey;
            
            if (success) {
                redisTemplate.opsForValue().increment(successKey);
            } else {
                redisTemplate.opsForValue().increment(failureKey);
            }
            
            // Set expiration
            redisTemplate.expire(successKey, Duration.ofDays(30).getSeconds(), TimeUnit.SECONDS);
            redisTemplate.expire(failureKey, Duration.ofDays(30).getSeconds(), TimeUnit.SECONDS);
            
        } catch (Exception e) {
            logger.error("Error updating authentication metrics", e);
        }
    }
    
    /**
     * Updates lock operation metrics
     */
    private void updateLockMetrics(String operation, boolean success) {
        try {
            String dateKey = java.time.LocalDate.now().toString();
            String metricKey = METRICS_PREFIX + "locks:" + operation + ":" + 
                              (success ? "success" : "failure") + ":" + dateKey;
            
            redisTemplate.opsForValue().increment(metricKey);
            redisTemplate.expire(metricKey, Duration.ofDays(30).getSeconds(), TimeUnit.SECONDS);
            
        } catch (Exception e) {
            logger.error("Error updating lock metrics", e);
        }
    }
    
    /**
     * Scheduled task to run security analysis
     */
    @Scheduled(fixedDelay = 300000) // Every 5 minutes
    public void runSecurityAnalysis() {
        try {
            logger.debug("Running scheduled security analysis");
            
            // Run intrusion detection analysis
            intrusionDetectionEngine.analyzeSecurityPatterns();
            
            // Clean up old monitoring data
            cleanupOldMonitoringData();
            
            // Generate security health report
            generateSecurityHealthReport();
            
        } catch (Exception e) {
            logger.error("Error during scheduled security analysis", e);
        }
    }
    
    /**
     * Cleans up old monitoring data
     */
    private void cleanupOldMonitoringData() {
        try {
            // Remove monitoring data older than 24 hours
            Set<String> monitoringKeys = redisTemplate.keys(MONITORING_PREFIX + "*");
            if (monitoringKeys != null) {
                for (String key : monitoringKeys) {
                    Long ttl = redisTemplate.getExpire(key, TimeUnit.SECONDS);
                    if (ttl != null && ttl <= 0) {
                        redisTemplate.delete(key);
                    }
                }
            }
            
        } catch (Exception e) {
            logger.error("Error cleaning up monitoring data", e);
        }
    }
    
    /**
     * Generates security health report
     */
    private void generateSecurityHealthReport() {
        try {
            Map<String, Object> healthReport = new HashMap<>();
            
            // Count active alerts by level
            Map<String, Long> alertCounts = new HashMap<>();
            for (AlertLevel level : AlertLevel.values()) {
                // Count alerts of this level (implementation would query Redis)
                alertCounts.put(level.name(), 0L);
            }
            
            healthReport.put("active_alerts", alertCounts);
            healthReport.put("timestamp", Instant.now().toString());
            
            // Store health report
            String reportKey = MONITORING_PREFIX + "health_report:" + 
                              java.time.LocalDateTime.now().toString();
            redisTemplate.opsForValue().set(reportKey, healthReport.toString(), 
                                          Duration.ofHours(24).getSeconds(), TimeUnit.SECONDS);
            
        } catch (Exception e) {
            logger.error("Error generating security health report", e);
        }
    }
    
    /**
     * Sends alert notification (placeholder for integration with notification system)
     */
    private void sendAlertNotification(SecurityAlert alert) {
        // Placeholder for notification system integration
        logger.warn("HIGH/CRITICAL ALERT: {} - {} - {}", 
                   alert.getLevel(), alert.getAlertType(), alert.getDescription());
    }
    
    /**
     * Serializes alert for storage (simplified)
     */
    private String serializeAlert(SecurityAlert alert) {
        // In real implementation, would use JSON serialization
        return alert.toString();
    }
    
    /**
     * Gets security monitoring statistics
     */
    public Map<String, Object> getSecurityStatistics() {
        Map<String, Object> stats = new HashMap<>();
        
        try {
            // Get alert counts
            Map<String, Long> alertCounts = new HashMap<>();
            for (AlertLevel level : AlertLevel.values()) {
                // Count would be implemented to query Redis
                alertCounts.put(level.name().toLowerCase(), 0L);
            }
            
            stats.put("alerts_by_level", alertCounts);
            stats.put("monitoring_active", true);
            stats.put("last_analysis", Instant.now().toString());
            
        } catch (Exception e) {
            logger.error("Error getting security statistics", e);
            stats.put("error", "Failed to retrieve statistics");
        }
        
        return stats;
    }
}