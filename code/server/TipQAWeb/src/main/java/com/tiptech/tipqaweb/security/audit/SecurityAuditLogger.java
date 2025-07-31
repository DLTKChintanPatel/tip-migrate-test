// LINT_TAG SECURITY_AUDIT_LOGGER_F6E5D4C3B2A1
package com.tiptech.tipqaweb.security.audit;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.Map;

/**
 * Comprehensive security audit logger for all lock operations and security events
 */
@Component
public class SecurityAuditLogger {
    
    private static final Logger auditLogger = LogManager.getLogger("SECURITY_AUDIT");
    private static final Logger logger = LogManager.getLogger(SecurityAuditLogger.class);
    
    @Autowired
    private SecurityAuditStorage auditStorage;
    
    private final ObjectMapper objectMapper = new ObjectMapper();
    
    /**
     * Logs successful WebSocket authentication
     */
    public void logWebSocketAuthenticationSuccess(String username, String ipAddress) {
        SecurityAuditEvent event = new SecurityAuditEvent()
            .setEventType("WEBSOCKET_AUTH_SUCCESS")
            .setUsername(username)
            .setIpAddress(ipAddress)
            .setDescription("WebSocket authentication successful")
            .setSuccess(true);
        
        logAuditEvent(event);
    }
    
    /**
     * Logs failed WebSocket authentication
     */
    public void logWebSocketAuthenticationFailure(String reason, String ipAddress) {
        logWebSocketAuthenticationFailure(reason, ipAddress, null);
    }
    
    public void logWebSocketAuthenticationFailure(String reason, String ipAddress, String username) {
        SecurityAuditEvent event = new SecurityAuditEvent()
            .setEventType("WEBSOCKET_AUTH_FAILURE")
            .setUsername(username)
            .setIpAddress(ipAddress)
            .setDescription("WebSocket authentication failed: " + reason)
            .setSuccess(false)
            .addMetadata("failure_reason", reason);
        
        logAuditEvent(event);
    }
    
    /**
     * Logs authorized WebSocket access
     */
    public void logWebSocketAuthorizedAccess(String username, String destination, String ipAddress) {
        SecurityAuditEvent event = new SecurityAuditEvent()
            .setEventType("WEBSOCKET_AUTHORIZED_ACCESS")
            .setUsername(username)
            .setIpAddress(ipAddress)
            .setDescription("Authorized WebSocket access to destination: " + destination)
            .setSuccess(true)
            .addMetadata("destination", destination);
        
        logAuditEvent(event);
    }
    
    /**
     * Logs unauthorized WebSocket access attempts
     */
    public void logWebSocketUnauthorizedAccess(String reason, String ipAddress) {
        logWebSocketUnauthorizedAccess(reason, ipAddress, null);
    }
    
    public void logWebSocketUnauthorizedAccess(String reason, String ipAddress, String username) {
        SecurityAuditEvent event = new SecurityAuditEvent()
            .setEventType("WEBSOCKET_UNAUTHORIZED_ACCESS")
            .setUsername(username)
            .setIpAddress(ipAddress)
            .setDescription("Unauthorized WebSocket access attempt: " + reason)
            .setSuccess(false)
            .addMetadata("access_denied_reason", reason);
        
        logAuditEvent(event);
    }
    
    /**
     * Logs successful lock acquisition
     */
    public void logLockAcquisition(String moduleCode, String recordId, String userId, String username, 
                                  String sessionId, String ipAddress, long timeoutSeconds) {
        SecurityAuditEvent event = new SecurityAuditEvent()
            .setEventType("LOCK_ACQUISITION_SUCCESS")
            .setUserId(userId)
            .setUsername(username)
            .setIpAddress(ipAddress)
            .setDescription(String.format("Record lock acquired for %s/%s", moduleCode, recordId))
            .setSuccess(true)
            .addMetadata("module_code", moduleCode)
            .addMetadata("record_id", recordId)
            .addMetadata("session_id", sessionId)
            .addMetadata("timeout_seconds", String.valueOf(timeoutSeconds));
        
        logAuditEvent(event);
    }
    
    /**
     * Logs failed lock acquisition
     */
    public void logLockAcquisitionFailure(String moduleCode, String recordId, String userId, 
                                         String username, String reason, String ipAddress) {
        SecurityAuditEvent event = new SecurityAuditEvent()
            .setEventType("LOCK_ACQUISITION_FAILURE")
            .setUserId(userId)
            .setUsername(username)
            .setIpAddress(ipAddress)
            .setDescription(String.format("Record lock acquisition failed for %s/%s: %s", 
                                         moduleCode, recordId, reason))
            .setSuccess(false)
            .addMetadata("module_code", moduleCode)
            .addMetadata("record_id", recordId)
            .addMetadata("failure_reason", reason);
        
        logAuditEvent(event);
    }
    
    /**
     * Logs lock release
     */
    public void logLockRelease(String moduleCode, String recordId, String userId, String status) {
        SecurityAuditEvent event = new SecurityAuditEvent()
            .setEventType("LOCK_RELEASE")
            .setUserId(userId)
            .setDescription(String.format("Record lock release for %s/%s - Status: %s", 
                                         moduleCode, recordId, status))
            .setSuccess("success".equals(status))
            .addMetadata("module_code", moduleCode)
            .addMetadata("record_id", recordId)
            .addMetadata("release_status", status);
        
        logAuditEvent(event);
    }
    
    /**
     * Logs lock extension
     */
    public void logLockExtension(String moduleCode, String recordId, String userId, long additionalSeconds) {
        SecurityAuditEvent event = new SecurityAuditEvent()
            .setEventType("LOCK_EXTENSION")
            .setUserId(userId)
            .setDescription(String.format("Record lock extended for %s/%s by %d seconds", 
                                         moduleCode, recordId, additionalSeconds))
            .setSuccess(true)
            .addMetadata("module_code", moduleCode)
            .addMetadata("record_id", recordId)
            .addMetadata("extension_seconds", String.valueOf(additionalSeconds));
        
        logAuditEvent(event);
    }
    
    /**
     * Logs rate limiting events
     */
    public void logRateLimitExceeded(String username, String ipAddress, String operation, int currentCount, int limit) {
        SecurityAuditEvent event = new SecurityAuditEvent()
            .setEventType("RATE_LIMIT_EXCEEDED")
            .setUsername(username)
            .setIpAddress(ipAddress)
            .setDescription(String.format("Rate limit exceeded for operation: %s (%d/%d)", 
                                         operation, currentCount, limit))
            .setSuccess(false)
            .addMetadata("operation", operation)
            .addMetadata("current_count", String.valueOf(currentCount))
            .addMetadata("rate_limit", String.valueOf(limit));
        
        logAuditEvent(event);
    }
    
    /**
     * Logs security violations and intrusion attempts
     */
    public void logSecurityViolation(String violationType, String username, String ipAddress, 
                                    String description, Map<String, String> additionalData) {
        SecurityAuditEvent event = new SecurityAuditEvent()
            .setEventType("SECURITY_VIOLATION")
            .setUsername(username)
            .setIpAddress(ipAddress)
            .setDescription(String.format("Security violation detected - %s: %s", violationType, description))
            .setSuccess(false)
            .addMetadata("violation_type", violationType);
        
        if (additionalData != null) {
            additionalData.forEach(event::addMetadata);
        }
        
        logAuditEvent(event);
    }
    
    /**
     * Logs encryption/decryption events
     */
    public void logEncryptionEvent(String operation, String dataType, boolean success, String username) {
        SecurityAuditEvent event = new SecurityAuditEvent()
            .setEventType("ENCRYPTION_EVENT")
            .setUsername(username)
            .setDescription(String.format("Encryption operation: %s on %s", operation, dataType))
            .setSuccess(success)
            .addMetadata("encryption_operation", operation)
            .addMetadata("data_type", dataType);
        
        logAuditEvent(event);
    }
    
    /**
     * Logs role-based access control events
     */
    public void logRbacEvent(String username, String resource, String action, boolean granted, String reason) {
        SecurityAuditEvent event = new SecurityAuditEvent()
            .setEventType("RBAC_ACCESS_CHECK")
            .setUsername(username)
            .setDescription(String.format("RBAC access check: %s on %s - %s", 
                                         action, resource, granted ? "GRANTED" : "DENIED"))
            .setSuccess(granted)
            .addMetadata("resource", resource)
            .addMetadata("action", action)
            .addMetadata("decision_reason", reason);
        
        logAuditEvent(event);
    }
    
    /**
     * Core method to log audit events
     */
    private void logAuditEvent(SecurityAuditEvent event) {
        try {
            // Set timestamp if not already set
            if (event.getTimestamp() == null) {
                event.setTimestamp(Instant.now());
            }
            
            // Convert to JSON for structured logging
            String eventJson = objectMapper.writeValueAsString(event);
            
            // Log to audit logger
            auditLogger.info("AUDIT_EVENT: {}", eventJson);
            
            // Store in audit storage (database, file, etc.)
            auditStorage.storeAuditEvent(event);
            
        } catch (Exception e) {
            logger.error("Failed to log audit event", e);
            // Fallback to simple logging if JSON serialization fails
            auditLogger.error("AUDIT_EVENT_ERROR: Type={}, User={}, Description={}", 
                             event.getEventType(), event.getUsername(), event.getDescription());
        }
    }
    
    /**
     * Security audit event data structure
     */
    public static class SecurityAuditEvent {
        private String eventType;
        private String userId;
        private String username;
        private String ipAddress;
        private String description;
        private boolean success;
        private Instant timestamp;
        private Map<String, String> metadata;
        
        public SecurityAuditEvent() {
            this.metadata = new HashMap<>();
            this.timestamp = Instant.now();
        }
        
        // Fluent setters
        public SecurityAuditEvent setEventType(String eventType) {
            this.eventType = eventType;
            return this;
        }
        
        public SecurityAuditEvent setUserId(String userId) {
            this.userId = userId;
            return this;
        }
        
        public SecurityAuditEvent setUsername(String username) {
            this.username = username;
            return this;
        }
        
        public SecurityAuditEvent setIpAddress(String ipAddress) {
            this.ipAddress = ipAddress;
            return this;
        }
        
        public SecurityAuditEvent setDescription(String description) {
            this.description = description;
            return this;
        }
        
        public SecurityAuditEvent setSuccess(boolean success) {
            this.success = success;
            return this;
        }
        
        public SecurityAuditEvent setTimestamp(Instant timestamp) {
            this.timestamp = timestamp;
            return this;
        }
        
        public SecurityAuditEvent addMetadata(String key, String value) {
            this.metadata.put(key, value);
            return this;
        }
        
        // Getters
        public String getEventType() { return eventType; }
        public String getUserId() { return userId; }
        public String getUsername() { return username; }
        public String getIpAddress() { return ipAddress; }
        public String getDescription() { return description; }
        public boolean isSuccess() { return success; }
        public Instant getTimestamp() { return timestamp; }
        public Map<String, String> getMetadata() { return metadata; }
    }
}