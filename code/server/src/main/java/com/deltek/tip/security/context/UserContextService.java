/**
 * Server-Side UserContextService
 * CRITICAL SECURITY SERVICE: Provides server-controlled user authentication context
 * Prevents session hijacking by ensuring user context always comes from server session
 */
package com.deltek.tip.security.context;

import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpSession;

import org.apache.commons.lang3.StringUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import com.deltek.tip.security.audit.SecurityAuditLogger;

@Service
public class UserContextService {
    
    private static final Logger logger = LoggerFactory.getLogger(UserContextService.class);
    private static final Logger securityLogger = LoggerFactory.getLogger("SECURITY");
    
    // Session validation cache to improve performance
    private final Map<String, UserContext> sessionContextCache = new ConcurrentHashMap<>();
    private final long CACHE_EXPIRY_MS = 300000; // 5 minutes
    
    @Autowired
    private SecurityAuditLogger securityAuditLogger;

    /**
     * Get current user context from server session
     * CRITICAL: Never trust client-provided user information
     */
    public UserContext getCurrentUserContext() {
        HttpServletRequest request = getCurrentRequest();
        if (request == null) {
            throw new SecurityException("No request context available");
        }
        
        HttpSession session = request.getSession(false);
        if (session == null) {
            throw new SecurityException("No valid session");
        }
        
        return getUserContextFromSession(session);
    }
    
    /**
     * Get current user's loginId from server session
     * CRITICAL: This is the ONLY valid source of user identity
     */
    public String getCurrentUserLoginId() {
        try {
            UserContext context = getCurrentUserContext();
            return context.getLoginId();
        } catch (SecurityException e) {
            logger.warn("Failed to get current user loginId: {}", e.getMessage());
            return null;
        }
    }
    
    /**
     * Validate request loginId against server session
     * CRITICAL: Must be called for all requests with loginId parameters
     */
    public ValidationResult validateLoginId(String requestLoginId) {
        if (StringUtils.isEmpty(requestLoginId)) {
            return new ValidationResult(true, "No loginId in request", null);
        }
        
        String sessionLoginId = getCurrentUserLoginId();
        if (StringUtils.isEmpty(sessionLoginId)) {
            securityLogger.error("SECURITY: No session loginId but request contains loginId: {}", requestLoginId);
            return new ValidationResult(false, "No valid session", "NO_SESSION");
        }
        
        if (!sessionLoginId.equals(requestLoginId)) {
            securityLogger.error("SECURITY: LoginId mismatch - Session: {}, Request: {}", 
                sessionLoginId, requestLoginId);
            
            // Log potential security violation
            securityAuditLogger.logSecurityViolation(new SecurityViolationEvent(
                "LOGINID_MISMATCH",
                String.format("Session loginId '%s' does not match request loginId '%s'", sessionLoginId, requestLoginId),
                getCurrentRequest().getRequestURI()
            ));
            
            return new ValidationResult(false, "LoginId validation failed", "LOGINID_MISMATCH");
        }
        
        return new ValidationResult(true, "LoginId validated successfully", null);
    }
    
    /**
     * Create secure request DTO with server-controlled user context
     * Use this to populate DTOs instead of trusting client data
     */
    public <T> T populateUserContext(T dto) {
        if (dto == null) return null;
        
        try {
            String sessionLoginId = getCurrentUserLoginId();
            if (StringUtils.isEmpty(sessionLoginId)) {
                throw new SecurityException("Cannot populate user context: no valid session");
            }
            
            // Use reflection to set loginId fields from server session
            populateLoginIdFields(dto, sessionLoginId);
            
            return dto;
        } catch (Exception e) {
            logger.error("Failed to populate user context for DTO", e);
            throw new SecurityException("User context population failed", e);
        }
    }
    
    /**
     * Get user context from session with caching for performance
     */
    private UserContext getUserContextFromSession(HttpSession session) {
        String sessionId = session.getId();
        
        // Check cache first
        UserContext cached = sessionContextCache.get(sessionId);
        if (cached != null && !cached.isExpired()) {
            return cached;
        }
        
        // Extract from session attributes
        String loginId = (String) session.getAttribute("loginId");
        String businessUnit = (String) session.getAttribute("businessUnit");
        String[] securityGroups = (String[]) session.getAttribute("securityGroups");
        
        if (StringUtils.isEmpty(loginId)) {
            throw new SecurityException("No loginId in session");
        }
        
        UserContext context = new UserContext(
            loginId,
            businessUnit,
            securityGroups,
            sessionId,
            System.currentTimeMillis()
        );
        
        // Cache the context
        sessionContextCache.put(sessionId, context);
        
        // Clean expired cache entries periodically
        cleanExpiredCacheEntries();
        
        return context;
    }
    
    /**
     * Populate loginId-related fields in DTO using reflection
     */
    private void populateLoginIdFields(Object dto, String sessionLoginId) {
        try {
            Class<?> clazz = dto.getClass();
            
            // Common loginId field names found in analysis
            String[] fieldNames = {"loginId", "whoCreated", "whoModified", "userId", "userLoginId"};
            
            for (String fieldName : fieldNames) {
                try {
                    java.lang.reflect.Field field = clazz.getDeclaredField(fieldName);
                    field.setAccessible(true);
                    
                    // Only populate if field is String type and currently null or empty
                    if (field.getType() == String.class) {
                        String currentValue = (String) field.get(dto);
                        if (StringUtils.isEmpty(currentValue)) {
                            field.set(dto, sessionLoginId);
                            logger.debug("Populated {} with session loginId: {}", fieldName, sessionLoginId);
                        } else if (!sessionLoginId.equals(currentValue)) {
                            // Client provided different loginId - security violation
                            securityLogger.warn("SECURITY: Client provided {} '{}' but session has '{}'", 
                                fieldName, currentValue, sessionLoginId);
                            // Override with session value
                            field.set(dto, sessionLoginId);
                        }
                    }
                } catch (NoSuchFieldException e) {
                    // Field doesn't exist in this DTO - that's fine
                }
            }
        } catch (Exception e) {
            logger.error("Error populating loginId fields", e);
            throw new SecurityException("Failed to populate user context fields", e);
        }
    }
    
    /**
     * Get current HTTP request from Spring context
     */
    private HttpServletRequest getCurrentRequest() {
        ServletRequestAttributes attributes = (ServletRequestAttributes) RequestContextHolder.getRequestAttributes();
        return attributes != null ? attributes.getRequest() : null;
    }
    
    /**
     * Clean expired cache entries
     */
    private void cleanExpiredCacheEntries() {
        if (sessionContextCache.size() > 1000) { // Only clean when cache gets large
            sessionContextCache.entrySet().removeIf(entry -> entry.getValue().isExpired());
        }
    }
    
    /**
     * User context data structure
     */
    public static class UserContext {
        private final String loginId;
        private final String businessUnit;
        private final String[] securityGroups;
        private final String sessionId;
        private final long timestamp;
        
        public UserContext(String loginId, String businessUnit, String[] securityGroups, 
                String sessionId, long timestamp) {
            this.loginId = loginId;
            this.businessUnit = businessUnit;
            this.securityGroups = securityGroups;
            this.sessionId = sessionId;
            this.timestamp = timestamp;
        }
        
        public boolean isExpired() {
            return (System.currentTimeMillis() - timestamp) > 300000; // 5 minutes
        }
        
        // Getters
        public String getLoginId() { return loginId; }
        public String getBusinessUnit() { return businessUnit; }
        public String[] getSecurityGroups() { return securityGroups; }
        public String getSessionId() { return sessionId; }
        public long getTimestamp() { return timestamp; }
    }
    
    /**
     * Validation result data structure
     */
    public static class ValidationResult {
        private final boolean valid;
        private final String message;
        private final String errorCode;
        
        public ValidationResult(boolean valid, String message, String errorCode) {
            this.valid = valid;
            this.message = message;
            this.errorCode = errorCode;
        }
        
        public boolean isValid() { return valid; }
        public String getMessage() { return message; }
        public String getErrorCode() { return errorCode; }
    }
    
    /**
     * Security violation event for audit logging
     */
    private static class SecurityViolationEvent {
        private final String type;
        private final String message;
        private final String endpoint;
        private final long timestamp;
        
        public SecurityViolationEvent(String type, String message, String endpoint) {
            this.type = type;
            this.message = message;
            this.endpoint = endpoint;
            this.timestamp = System.currentTimeMillis();
        }
        
        // Getters
        public String getType() { return type; }
        public String getMessage() { return message; }
        public String getEndpoint() { return endpoint; }
        public long getTimestamp() { return timestamp; }
    }
}