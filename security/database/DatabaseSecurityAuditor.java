// LINT_TAG Security Database Access Foundation Agent - Database Security Auditor
package com.tiptech.tipqaweb.security.database;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.scheduling.annotation.Async;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.Authentication;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;

import java.time.Instant;
import java.time.ZoneOffset;
import java.time.format.DateTimeFormatter;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;
import java.util.UUID;

/**
 * Database Security Auditor for comprehensive audit logging of database access
 * Features:
 * - Real-time security event logging
 * - Structured audit trail with JSON formatting
 * - Performance monitoring and alerting
 * - Compliance reporting capabilities
 * - Asynchronous logging for performance
 * - Event correlation and anomaly detection
 */
@Component
public class DatabaseSecurityAuditor {
    
    private static final Logger auditLogger = LogManager.getLogger("DATABASE_SECURITY_AUDIT");
    private static final Logger alertLogger = LogManager.getLogger("SECURITY_ALERTS");
    private static final Logger logger = LogManager.getLogger(DatabaseSecurityAuditor.class);
    
    // Audit event types
    public enum AuditEventType {
        CONNECTION_CREATED,
        CONNECTION_RELEASED,
        QUERY_EXECUTED,
        SECURITY_VIOLATION,
        AUTHENTICATION_FAILURE,
        ACCESS_DENIED,
        SUSPICIOUS_ACTIVITY,
        PERFORMANCE_ALERT,
        CONFIGURATION_CHANGE
    }
    
    // Security alert levels
    public enum SecurityAlertLevel {
        LOW, MEDIUM, HIGH, CRITICAL
    }
    
    private final ObjectMapper objectMapper = new ObjectMapper();
    private final AtomicLong auditSequence = new AtomicLong(0);
    
    // Security monitoring counters
    private final Map<String, AtomicLong> userConnectionCounts = new ConcurrentHashMap<>();
    private final Map<String, AtomicLong> userQueryCounts = new ConcurrentHashMap<>();
    private final Map<String, Long> lastActivityTime = new ConcurrentHashMap<>();
    
    // Configuration thresholds
    private static final int MAX_CONNECTIONS_PER_HOUR = 100;
    private static final int MAX_QUERIES_PER_MINUTE = 1000;
    private static final long SUSPICIOUS_ACTIVITY_THRESHOLD_MS = 60000; // 1 minute
    
    /**
     * Initialize the security auditor
     */
    public void initialize() {
        logger.info("Initializing Database Security Auditor");
        
        // Log initialization
        auditSecurityEvent(
            AuditEventType.CONFIGURATION_CHANGE,
            "DATABASE_AUDITOR_INITIALIZED",
            "Database Security Auditor initialized successfully",
            null,
            null,
            SecurityAlertLevel.LOW,
            null
        );
        
        logger.info("Database Security Auditor initialized successfully");
    }
    
    /**
     * Audit database connection creation
     */
    @Async
    public void auditConnectionCreated(String userId, String connectionId, String purpose, String clientInfo) {
        try {
            ObjectNode details = objectMapper.createObjectNode();
            details.put("connectionId", connectionId);
            details.put("purpose", purpose);
            details.put("clientInfo", clientInfo);
            details.put("readOnlyMode", true);
            
            // Update connection monitoring
            AtomicLong userConnCount = userConnectionCounts.computeIfAbsent(userId, k -> new AtomicLong(0));
            long currentConnections = userConnCount.incrementAndGet();
            details.put("userConnectionCount", currentConnections);
            
            // Check for suspicious activity
            SecurityAlertLevel alertLevel = SecurityAlertLevel.LOW;
            if (currentConnections > MAX_CONNECTIONS_PER_HOUR) {
                alertLevel = SecurityAlertLevel.HIGH;
                alertSecurityViolation(userId, "EXCESSIVE_CONNECTIONS", 
                    "User exceeded maximum connections per hour: " + currentConnections);
            }
            
            auditSecurityEvent(
                AuditEventType.CONNECTION_CREATED,
                "DATABASE_CONNECTION_CREATED",
                "Secure database connection established",
                userId,
                connectionId,
                alertLevel,
                details
            );
            
            updateUserActivity(userId);
            
        } catch (Exception e) {
            logger.error("Error auditing connection creation", e);
        }
    }
    
    /**
     * Audit database connection release
     */
    @Async
    public void auditConnectionReleased(String userId, String connectionId) {
        try {
            ObjectNode details = objectMapper.createObjectNode();
            details.put("connectionId", connectionId);
            
            // Update connection monitoring
            AtomicLong userConnCount = userConnectionCounts.get(userId);
            if (userConnCount != null) {
                long currentConnections = userConnCount.decrementAndGet();
                details.put("userConnectionCount", currentConnections);
            }
            
            auditSecurityEvent(
                AuditEventType.CONNECTION_RELEASED,
                "DATABASE_CONNECTION_RELEASED",
                "Secure database connection released",
                userId,
                connectionId,
                SecurityAlertLevel.LOW,
                details
            );
            
            updateUserActivity(userId);
            
        } catch (Exception e) {
            logger.error("Error auditing connection release", e);
        }
    }
    
    /**
     * Audit query execution
     */
    @Async
    public void auditQueryExecuted(String userId, String connectionId, String query, 
                                  long executionTimeMs, int resultCount) {
        try {
            ObjectNode details = objectMapper.createObjectNode();
            details.put("connectionId", connectionId);
            details.put("query", sanitizeQueryForAudit(query));
            details.put("executionTimeMs", executionTimeMs);
            details.put("resultCount", resultCount);
            
            // Update query monitoring
            AtomicLong userQueryCount = userQueryCounts.computeIfAbsent(userId, k -> new AtomicLong(0));
            long currentQueries = userQueryCount.incrementAndGet();
            details.put("userQueryCount", currentQueries);
            
            // Performance monitoring
            SecurityAlertLevel alertLevel = SecurityAlertLevel.LOW;
            if (executionTimeMs > 30000) { // 30 seconds
                alertLevel = SecurityAlertLevel.MEDIUM;
                alertLogger.warn("Slow query detected - User: {}, Time: {}ms, Query: {}", 
                               userId, executionTimeMs, sanitizeQueryForAudit(query));
            }
            
            if (currentQueries > MAX_QUERIES_PER_MINUTE) {
                alertLevel = SecurityAlertLevel.HIGH;
                alertSecurityViolation(userId, "EXCESSIVE_QUERIES", 
                    "User exceeded maximum queries per minute: " + currentQueries);
            }
            
            auditSecurityEvent(
                AuditEventType.QUERY_EXECUTED,
                "DATABASE_QUERY_EXECUTED",
                "Database query executed successfully",
                userId,
                connectionId,
                alertLevel,
                details
            );
            
            updateUserActivity(userId);
            
        } catch (Exception e) {
            logger.error("Error auditing query execution", e);
        }
    }
    
    /**
     * Audit security violations
     */
    @Async
    public void auditSecurityViolation(String userId, String connectionId, String violationType, 
                                      String description, String attemptedAction) {
        try {
            ObjectNode details = objectMapper.createObjectNode();
            details.put("connectionId", connectionId);
            details.put("violationType", violationType);
            details.put("attemptedAction", attemptedAction);
            
            auditSecurityEvent(
                AuditEventType.SECURITY_VIOLATION,
                "SECURITY_VIOLATION_DETECTED",
                description,
                userId,
                connectionId,
                SecurityAlertLevel.HIGH,
                details
            );
            
            // Alert security team
            alertSecurityViolation(userId, violationType, description);
            
        } catch (Exception e) {
            logger.error("Error auditing security violation", e);
        }
    }
    
    /**
     * Audit authentication failures
     */
    @Async
    public void auditAuthenticationFailure(String userId, String reason, String clientInfo) {
        try {
            ObjectNode details = objectMapper.createObjectNode();
            details.put("reason", reason);
            details.put("clientInfo", clientInfo);
            
            auditSecurityEvent(
                AuditEventType.AUTHENTICATION_FAILURE,
                "DATABASE_AUTHENTICATION_FAILURE",
                "Database authentication failed",
                userId,
                null,
                SecurityAlertLevel.MEDIUM,
                details
            );
            
        } catch (Exception e) {
            logger.error("Error auditing authentication failure", e);
        }
    }
    
    /**
     * Audit access denied events
     */
    @Async
    public void auditAccessDenied(String userId, String resource, String action, String reason) {
        try {
            ObjectNode details = objectMapper.createObjectNode();
            details.put("resource", resource);
            details.put("action", action);
            details.put("reason", reason);
            
            auditSecurityEvent(
                AuditEventType.ACCESS_DENIED,
                "DATABASE_ACCESS_DENIED",
                "Database access denied",
                userId,
                null,
                SecurityAlertLevel.MEDIUM,
                details
            );
            
        } catch (Exception e) {
            logger.error("Error auditing access denied", e);
        }
    }
    
    /**
     * Core audit event logging method
     */
    private void auditSecurityEvent(AuditEventType eventType, String eventCode, String description,
                                   String userId, String connectionId, SecurityAlertLevel alertLevel,
                                   ObjectNode details) {
        try {
            ObjectNode auditEvent = objectMapper.createObjectNode();
            
            // Basic audit information
            auditEvent.put("auditId", UUID.randomUUID().toString());
            auditEvent.put("sequence", auditSequence.incrementAndGet());
            auditEvent.put("timestamp", Instant.now().atOffset(ZoneOffset.UTC)
                          .format(DateTimeFormatter.ISO_INSTANT));
            auditEvent.put("eventType", eventType.toString());
            auditEvent.put("eventCode", eventCode);
            auditEvent.put("description", description);
            auditEvent.put("alertLevel", alertLevel.toString());
            
            // User and session information
            auditEvent.put("userId", userId != null ? userId : "UNKNOWN");
            auditEvent.put("connectionId", connectionId);
            auditEvent.put("sessionId", getSessionId());
            auditEvent.put("threadId", Thread.currentThread().getId());
            auditEvent.put("threadName", Thread.currentThread().getName());
            
            // Authentication context
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
            if (auth != null) {
                auditEvent.put("authenticatedUser", auth.getName());
                auditEvent.put("authenticationMethod", auth.getClass().getSimpleName());
                auditEvent.put("authorities", auth.getAuthorities().toString());
            }
            
            // System information
            auditEvent.put("hostName", getHostName());
            auditEvent.put("applicationName", "TipQA-DatabaseSecurity");
            auditEvent.put("version", "1.0.0");
            
            // Event-specific details
            if (details != null) {
                auditEvent.set("details", details);
            }
            
            // Log the structured audit event
            auditLogger.info(auditEvent.toString());
            
            // Send alerts if needed
            if (alertLevel == SecurityAlertLevel.HIGH || alertLevel == SecurityAlertLevel.CRITICAL) {
                alertLogger.error("HIGH PRIORITY SECURITY EVENT: {}", auditEvent.toString());
            }
            
        } catch (Exception e) {
            logger.error("Critical error in audit logging", e);
            // Fallback logging
            auditLogger.error("AUDIT_LOGGING_ERROR: EventType={}, UserId={}, Description={}", 
                            eventType, userId, description);
        }
    }
    
    /**
     * Alert security violations to monitoring systems
     */
    private void alertSecurityViolation(String userId, String violationType, String description) {
        try {
            ObjectNode alert = objectMapper.createObjectNode();
            alert.put("alertId", UUID.randomUUID().toString());
            alert.put("timestamp", Instant.now().atOffset(ZoneOffset.UTC)
                     .format(DateTimeFormatter.ISO_INSTANT));
            alert.put("alertType", "SECURITY_VIOLATION");
            alert.put("severity", "HIGH");
            alert.put("userId", userId);
            alert.put("violationType", violationType);
            alert.put("description", description);
            alert.put("source", "DatabaseSecurityAuditor");
            
            alertLogger.error("SECURITY_ALERT: {}", alert.toString());
            
            // Additional alerting mechanisms can be added here
            // (email, SIEM integration, etc.)
            
        } catch (Exception e) {
            logger.error("Error sending security alert", e);
        }
    }
    
    /**
     * Update user activity tracking
     */
    private void updateUserActivity(String userId) {
        lastActivityTime.put(userId, System.currentTimeMillis());
        
        // Check for suspicious patterns
        detectSuspiciousActivity(userId);
    }
    
    /**
     * Detect suspicious activity patterns
     */
    private void detectSuspiciousActivity(String userId) {
        try {
            Long lastActivity = lastActivityTime.get(userId);
            if (lastActivity != null) {
                long timeSinceLastActivity = System.currentTimeMillis() - lastActivity;
                
                // Check for rapid-fire activity
                if (timeSinceLastActivity < SUSPICIOUS_ACTIVITY_THRESHOLD_MS) {
                    AtomicLong queryCount = userQueryCounts.get(userId);
                    AtomicLong connCount = userConnectionCounts.get(userId);
                    
                    if ((queryCount != null && queryCount.get() > 100) || 
                        (connCount != null && connCount.get() > 20)) {
                        
                        auditSecurityEvent(
                            AuditEventType.SUSPICIOUS_ACTIVITY,
                            "RAPID_FIRE_ACTIVITY_DETECTED",
                            "Suspicious rapid-fire database activity detected",
                            userId,
                            null,
                            SecurityAlertLevel.HIGH,
                            createSuspiciousActivityDetails(userId)
                        );
                    }
                }
            }
        } catch (Exception e) {
            logger.error("Error in suspicious activity detection", e);
        }
    }
    
    /**
     * Create details object for suspicious activity
     */
    private ObjectNode createSuspiciousActivityDetails(String userId) {
        ObjectNode details = objectMapper.createObjectNode();
        
        AtomicLong queryCount = userQueryCounts.get(userId);
        AtomicLong connCount = userConnectionCounts.get(userId);
        
        details.put("queryCount", queryCount != null ? queryCount.get() : 0);
        details.put("connectionCount", connCount != null ? connCount.get() : 0);
        details.put("timeWindow", SUSPICIOUS_ACTIVITY_THRESHOLD_MS);
        
        return details;
    }
    
    /**
     * Sanitize query for audit logging
     */
    private String sanitizeQueryForAudit(String query) {
        if (query == null) return "NULL_QUERY";
        
        // Remove sensitive data patterns
        String sanitized = query.replaceAll("(?i)(password|pwd|secret|key|token)\\s*=\\s*'[^']*'", "$1='***'");
        sanitized = sanitized.replaceAll("(?i)(password|pwd|secret|key|token)\\s*=\\s*\"[^\"]*\"", "$1=\"***\"");
        
        // Limit length
        if (sanitized.length() > 1000) {
            sanitized = sanitized.substring(0, 997) + "...";
        }
        
        return sanitized;
    }
    
    /**
     * Get current session ID
     */
    private String getSessionId() {
        try {
            // Implementation would extract session ID from current context
            return "SESSION_" + Thread.currentThread().getId();
        } catch (Exception e) {
            return "UNKNOWN_SESSION";
        }
    }
    
    /**
     * Get host name
     */
    private String getHostName() {
        try {
            return java.net.InetAddress.getLocalHost().getHostName();
        } catch (Exception e) {
            return "UNKNOWN_HOST";
        }
    }
    
    /**
     * Get audit statistics
     */
    public AuditStatistics getAuditStatistics() {
        return new AuditStatistics(
            auditSequence.get(),
            userConnectionCounts.size(),
            userQueryCounts.values().stream().mapToLong(AtomicLong::get).sum(),
            userConnectionCounts.values().stream().mapToLong(AtomicLong::get).sum()
        );
    }
    
    /**
     * Reset user activity counters (typically called periodically)
     */
    public void resetActivityCounters() {
        logger.info("Resetting user activity counters");
        userConnectionCounts.clear();
        userQueryCounts.clear();
        
        auditSecurityEvent(
            AuditEventType.CONFIGURATION_CHANGE,
            "ACTIVITY_COUNTERS_RESET",
            "User activity counters reset",
            null,
            null,
            SecurityAlertLevel.LOW,
            null
        );
    }
    
    /**
     * Audit statistics holder
     */
    public static class AuditStatistics {
        public final long totalAuditEvents;
        public final int activeUsers;
        public final long totalQueries;
        public final long totalConnections;
        
        public AuditStatistics(long totalAuditEvents, int activeUsers, long totalQueries, long totalConnections) {
            this.totalAuditEvents = totalAuditEvents;
            this.activeUsers = activeUsers;
            this.totalQueries = totalQueries;
            this.totalConnections = totalConnections;
        }
        
        @Override
        public String toString() {
            return String.format("AuditStatistics{events=%d, users=%d, queries=%d, connections=%d}",
                               totalAuditEvents, activeUsers, totalQueries, totalConnections);
        }
    }
}