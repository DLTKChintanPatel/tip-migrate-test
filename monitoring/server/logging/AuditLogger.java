package com.tiptech.tipqaweb.logging;

import org.springframework.stereotype.Component;

import java.util.HashMap;
import java.util.Map;

/**
 * Specialized audit logger for tracking data changes, user actions,
 * and compliance-related events in the TIP application.
 */
@Component
public class AuditLogger {

    private final StructuredLogger structuredLogger;

    public AuditLogger(StructuredLogger structuredLogger) {
        this.structuredLogger = structuredLogger;
    }

    /**
     * Logs a record lock acquisition event
     */
    public void logRecordLocked(String moduleCode, String recordSN, String userId, 
                               String sessionId, String businessUnit, String lockReason) {
        Map<String, Object> auditData = new HashMap<>();
        auditData.put("action", "RECORD_LOCKED");
        auditData.put("moduleCode", moduleCode);
        auditData.put("recordSN", recordSN);
        auditData.put("lockReason", lockReason);
        auditData.put("auditCategory", "DATA_ACCESS");
        
        structuredLogger.info("AUDIT_RECORD_LOCK", 
            String.format("Record locked: %s:%s by user %s", moduleCode, recordSN, userId), 
            auditData);
    }

    /**
     * Logs a record lock release event
     */
    public void logRecordUnlocked(String moduleCode, String recordSN, String userId, 
                                 String sessionId, String businessUnit, String unlockReason, 
                                 long lockDurationMs) {
        Map<String, Object> auditData = new HashMap<>();
        auditData.put("action", "RECORD_UNLOCKED");
        auditData.put("moduleCode", moduleCode);
        auditData.put("recordSN", recordSN);
        auditData.put("unlockReason", unlockReason);
        auditData.put("lockDurationMs", lockDurationMs);
        auditData.put("auditCategory", "DATA_ACCESS");
        
        structuredLogger.info("AUDIT_RECORD_UNLOCK", 
            String.format("Record unlocked: %s:%s by user %s after %dms", 
                         moduleCode, recordSN, userId, lockDurationMs), 
            auditData);
    }

    /**
     * Logs a data modification event
     */
    public void logDataModification(String moduleCode, String recordSN, String userId, 
                                   String fieldName, String oldValue, String newValue, 
                                   String changeReason) {
        Map<String, Object> auditData = new HashMap<>();
        auditData.put("action", "DATA_MODIFIED");
        auditData.put("moduleCode", moduleCode);
        auditData.put("recordSN", recordSN);
        auditData.put("fieldName", fieldName);
        auditData.put("oldValue", sanitizeValue(oldValue));
        auditData.put("newValue", sanitizeValue(newValue));
        auditData.put("changeReason", changeReason);
        auditData.put("auditCategory", "DATA_CHANGE");
        
        structuredLogger.info("AUDIT_DATA_CHANGE", 
            String.format("Data modified in %s:%s field %s by user %s", 
                         moduleCode, recordSN, fieldName, userId), 
            auditData);
    }

    /**
     * Logs a record creation event
     */
    public void logRecordCreated(String moduleCode, String recordSN, String userId, 
                                String recordType, Map<String, Object> initialData) {
        Map<String, Object> auditData = new HashMap<>();
        auditData.put("action", "RECORD_CREATED");
        auditData.put("moduleCode", moduleCode);
        auditData.put("recordSN", recordSN);
        auditData.put("recordType", recordType);
        auditData.put("auditCategory", "DATA_LIFECYCLE");
        
        if (initialData != null) {
            auditData.put("initialData", sanitizeDataMap(initialData));
        }
        
        structuredLogger.info("AUDIT_RECORD_CREATE", 
            String.format("Record created: %s:%s of type %s by user %s", 
                         moduleCode, recordSN, recordType, userId), 
            auditData);
    }

    /**
     * Logs a record deletion event
     */
    public void logRecordDeleted(String moduleCode, String recordSN, String userId, 
                                String deleteReason, Map<String, Object> recordData) {
        Map<String, Object> auditData = new HashMap<>();
        auditData.put("action", "RECORD_DELETED");
        auditData.put("moduleCode", moduleCode);
        auditData.put("recordSN", recordSN);
        auditData.put("deleteReason", deleteReason);
        auditData.put("auditCategory", "DATA_LIFECYCLE");
        
        if (recordData != null) {
            auditData.put("deletedData", sanitizeDataMap(recordData));
        }
        
        structuredLogger.warn("AUDIT_RECORD_DELETE", 
            String.format("Record deleted: %s:%s by user %s, reason: %s", 
                         moduleCode, recordSN, userId, deleteReason), 
            auditData);
    }

    /**
     * Logs a user login event
     */
    public void logUserLogin(String userId, String sessionId, String clientIp, 
                           String userAgent, boolean success, String failureReason) {
        Map<String, Object> auditData = new HashMap<>();
        auditData.put("action", "USER_LOGIN");
        auditData.put("success", success);
        auditData.put("clientIp", maskIpAddress(clientIp));
        auditData.put("userAgent", sanitizeUserAgent(userAgent));
        auditData.put("auditCategory", "AUTHENTICATION");
        
        if (!success && failureReason != null) {
            auditData.put("failureReason", failureReason);
        }
        
        String message = String.format("User %s %s from IP %s", 
                                     userId, success ? "logged in" : "failed to log in", 
                                     maskIpAddress(clientIp));
        
        if (success) {
            structuredLogger.info("AUDIT_LOGIN_SUCCESS", message, auditData);
        } else {
            structuredLogger.warn("AUDIT_LOGIN_FAILURE", message, auditData);
        }
    }

    /**
     * Logs a user logout event
     */
    public void logUserLogout(String userId, String sessionId, long sessionDurationMs, 
                             String logoutReason) {
        Map<String, Object> auditData = new HashMap<>();
        auditData.put("action", "USER_LOGOUT");
        auditData.put("sessionDurationMs", sessionDurationMs);
        auditData.put("logoutReason", logoutReason);
        auditData.put("auditCategory", "AUTHENTICATION");
        
        structuredLogger.info("AUDIT_LOGOUT", 
            String.format("User %s logged out after %dms, reason: %s", 
                         userId, sessionDurationMs, logoutReason), 
            auditData);
    }

    /**
     * Logs an access denied event
     */
    public void logAccessDenied(String userId, String resourceType, String resourceId, 
                               String requiredPermission, String requestPath) {
        Map<String, Object> auditData = new HashMap<>();
        auditData.put("action", "ACCESS_DENIED");
        auditData.put("resourceType", resourceType);
        auditData.put("resourceId", resourceId);
        auditData.put("requiredPermission", requiredPermission);
        auditData.put("requestPath", requestPath);
        auditData.put("auditCategory", "AUTHORIZATION");
        
        structuredLogger.warn("AUDIT_ACCESS_DENIED", 
            String.format("Access denied for user %s to %s:%s (requires %s)", 
                         userId, resourceType, resourceId, requiredPermission), 
            auditData);
    }

    /**
     * Logs a permission change event
     */
    public void logPermissionChange(String adminUserId, String targetUserId, String permissionType, 
                                   String oldPermission, String newPermission, String changeReason) {
        Map<String, Object> auditData = new HashMap<>();
        auditData.put("action", "PERMISSION_CHANGED");
        auditData.put("targetUserId", targetUserId);
        auditData.put("permissionType", permissionType);
        auditData.put("oldPermission", oldPermission);
        auditData.put("newPermission", newPermission);
        auditData.put("changeReason", changeReason);
        auditData.put("auditCategory", "AUTHORIZATION");
        
        structuredLogger.warn("AUDIT_PERMISSION_CHANGE", 
            String.format("Permission changed by %s for user %s: %s %s -> %s", 
                         adminUserId, targetUserId, permissionType, oldPermission, newPermission), 
            auditData);
    }

    /**
     * Logs a system configuration change
     */
    public void logConfigurationChange(String adminUserId, String configurationKey, 
                                     String oldValue, String newValue, String changeReason) {
        Map<String, Object> auditData = new HashMap<>();
        auditData.put("action", "CONFIGURATION_CHANGED");
        auditData.put("configurationKey", configurationKey);
        auditData.put("oldValue", sanitizeValue(oldValue));
        auditData.put("newValue", sanitizeValue(newValue));
        auditData.put("changeReason", changeReason);
        auditData.put("auditCategory", "SYSTEM_ADMIN");
        
        structuredLogger.warn("AUDIT_CONFIG_CHANGE", 
            String.format("Configuration %s changed by %s: %s -> %s", 
                         configurationKey, adminUserId, sanitizeValue(oldValue), sanitizeValue(newValue)), 
            auditData);
    }

    /**
     * Logs a file download event
     */
    public void logFileDownload(String userId, String fileName, String fileType, 
                               long fileSizeBytes, String downloadReason) {
        Map<String, Object> auditData = new HashMap<>();
        auditData.put("action", "FILE_DOWNLOADED");
        auditData.put("fileName", fileName);
        auditData.put("fileType", fileType);
        auditData.put("fileSizeBytes", fileSizeBytes);
        auditData.put("downloadReason", downloadReason);
        auditData.put("auditCategory", "DATA_ACCESS");
        
        structuredLogger.info("AUDIT_FILE_DOWNLOAD", 
            String.format("File %s (%s, %d bytes) downloaded by user %s", 
                         fileName, fileType, fileSizeBytes, userId), 
            auditData);
    }

    /**
     * Logs a file upload event
     */
    public void logFileUpload(String userId, String fileName, String fileType, 
                             long fileSizeBytes, String uploadReason, boolean success) {
        Map<String, Object> auditData = new HashMap<>();
        auditData.put("action", "FILE_UPLOADED");
        auditData.put("fileName", fileName);
        auditData.put("fileType", fileType);
        auditData.put("fileSizeBytes", fileSizeBytes);
        auditData.put("uploadReason", uploadReason);
        auditData.put("success", success);
        auditData.put("auditCategory", "DATA_MODIFICATION");
        
        String message = String.format("File %s (%s, %d bytes) %s by user %s", 
                                     fileName, fileType, fileSizeBytes, 
                                     success ? "uploaded" : "upload failed", userId);
        
        if (success) {
            structuredLogger.info("AUDIT_FILE_UPLOAD", message, auditData);
        } else {
            structuredLogger.warn("AUDIT_FILE_UPLOAD_FAILED", message, auditData);
        }
    }

    /**
     * Sanitizes sensitive values for logging
     */
    private String sanitizeValue(String value) {
        if (value == null) return null;
        
        // Mask potential sensitive data
        if (value.toLowerCase().contains("password") || 
            value.toLowerCase().contains("secret") ||
            value.toLowerCase().contains("token")) {
            return "[MASKED]";
        }
        
        // Truncate very long values
        if (value.length() > 500) {
            return value.substring(0, 497) + "...";
        }
        
        return value;
    }

    /**
     * Sanitizes a map of data for logging
     */
    private Map<String, Object> sanitizeDataMap(Map<String, Object> data) {
        if (data == null) return null;
        
        Map<String, Object> sanitized = new HashMap<>();
        data.forEach((key, value) -> {
            if (key.toLowerCase().contains("password") || 
                key.toLowerCase().contains("secret") ||
                key.toLowerCase().contains("token")) {
                sanitized.put(key, "[MASKED]");
            } else {
                sanitized.put(key, value);
            }
        });
        
        return sanitized;
    }

    /**
     * Masks IP address for privacy
     */
    private String maskIpAddress(String ip) {
        if (ip == null) return null;
        
        if (ip.matches("\\d+\\.\\d+\\.\\d+\\.\\d+")) {
            int lastDot = ip.lastIndexOf('.');
            return ip.substring(0, lastDot) + ".xxx";
        }
        
        return "masked";
    }

    /**
     * Sanitizes user agent string for logging
     */
    private String sanitizeUserAgent(String userAgent) {
        if (userAgent == null) return null;
        
        // Extract only basic browser information, remove detailed version info
        String sanitized = userAgent.replaceAll("\\d+\\.\\d+\\.\\d+", "X.X.X");
        
        // Truncate if too long
        if (sanitized.length() > 200) {
            sanitized = sanitized.substring(0, 197) + "...";
        }
        
        return sanitized;
    }
}