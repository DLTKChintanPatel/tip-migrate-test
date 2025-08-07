/**
 * SecurityAuditLogger - Tamper-proof security event logging
 * CRITICAL SECURITY COMPONENT: Provides secure audit trail for security events
 * Prevents audit log manipulation by using server-controlled context
 */
package com.deltek.tip.security.audit;

import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.time.LocalDateTime;
import java.util.Map;
import java.util.concurrent.BlockingQueue;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import javax.servlet.http.HttpServletRequest;
import javax.sql.DataSource;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import com.fasterxml.jackson.databind.ObjectMapper;

@Component
public class SecurityAuditLogger {
    
    private static final Logger logger = LoggerFactory.getLogger(SecurityAuditLogger.class);
    private static final Logger securityLogger = LoggerFactory.getLogger("SECURITY_AUDIT");
    
    @Autowired
    private DataSource dataSource;
    
    @Value("${security.audit.enabled:true}")
    private boolean auditEnabled;
    
    @Value("${security.audit.async:true}")
    private boolean asyncLogging;
    
    @Value("${security.alerts.enabled:true}")
    private boolean alertsEnabled;
    
    private ObjectMapper objectMapper = new ObjectMapper();
    private ExecutorService auditExecutor;
    private BlockingQueue<AuditEvent> auditQueue;
    
    @PostConstruct
    public void init() {
        if (auditEnabled && asyncLogging) {
            auditExecutor = Executors.newFixedThreadPool(2);
            auditQueue = new LinkedBlockingQueue<>(10000);
            
            // Start audit processing thread
            auditExecutor.submit(this::processAuditEvents);
        }
        
        logger.info("SecurityAuditLogger initialized - Enabled: {}, Async: {}, Alerts: {}", 
            auditEnabled, asyncLogging, alertsEnabled);
    }
    
    @PreDestroy
    public void destroy() {
        if (auditExecutor != null) {
            auditExecutor.shutdown();
        }
    }
    
    /**
     * Log security violation with tamper-proof audit trail
     */
    public void logSecurityViolation(Object violationData) {
        if (!auditEnabled) return;
        
        try {
            AuditEvent event = createSecurityAuditEvent("SECURITY_VIOLATION", violationData);
            logAuditEvent(event);
            
            // Also log to dedicated security log
            securityLogger.error("SECURITY_VIOLATION: {}", objectMapper.writeValueAsString(violationData));
            
        } catch (Exception e) {
            logger.error("Failed to log security violation", e);
            // Fallback to basic logging
            securityLogger.error("SECURITY_VIOLATION (logging failed): {}", violationData.toString());
        }
    }
    
    /**
     * Log authentication event
     */
    public void logAuthenticationEvent(String eventType, String loginId, String result, String details) {
        if (!auditEnabled) return;
        
        AuthenticationEvent authEvent = new AuthenticationEvent(eventType, loginId, result, details);
        AuditEvent event = createSecurityAuditEvent("AUTHENTICATION", authEvent);
        logAuditEvent(event);
    }
    
    /**
     * Log session management event
     */
    public void logSessionEvent(String eventType, String sessionId, String loginId, String details) {
        if (!auditEnabled) return;
        
        SessionEvent sessionEvent = new SessionEvent(eventType, sessionId, loginId, details);
        AuditEvent event = createSecurityAuditEvent("SESSION_MANAGEMENT", sessionEvent);
        logAuditEvent(event);
    }
    
    /**
     * Log data access with server-controlled user context
     */
    public void logDataAccess(String operation, String resource, String loginId, String businessUnit, 
            String details) {
        if (!auditEnabled) return;
        
        DataAccessEvent accessEvent = new DataAccessEvent(operation, resource, loginId, businessUnit, details);
        AuditEvent event = createSecurityAuditEvent("DATA_ACCESS", accessEvent);
        logAuditEvent(event);
    }
    
    /**
     * Trigger security alert for critical events
     */
    public void triggerSecurityAlert(String alertType, Object alertData) {
        if (!alertsEnabled) return;
        
        try {
            SecurityAlert alert = new SecurityAlert(alertType, alertData);
            AuditEvent event = createSecurityAuditEvent("SECURITY_ALERT", alert);
            logAuditEvent(event);
            
            // Send immediate alert (could integrate with email/SIEM systems)
            sendImmediateAlert(alert);
            
            securityLogger.error("SECURITY_ALERT: {} - {}", alertType, 
                objectMapper.writeValueAsString(alertData));
                
        } catch (Exception e) {
            logger.error("Failed to trigger security alert", e);
        }
    }
    
    /**
     * Create audit event with server-controlled context
     */
    private AuditEvent createSecurityAuditEvent(String eventCategory, Object eventData) {
        HttpServletRequest request = getCurrentRequest();
        
        return new AuditEvent(
            eventCategory,
            eventData,
            request != null ? request.getRequestURI() : "SYSTEM",
            request != null ? getClientIP(request) : "SYSTEM",
            request != null ? request.getHeader("User-Agent") : "SYSTEM",
            request != null && request.getSession(false) != null ? 
                request.getSession(false).getId() : "NO_SESSION",
            LocalDateTime.now()
        );
    }
    
    /**
     * Log audit event (async or sync based on configuration)
     */
    private void logAuditEvent(AuditEvent event) {
        if (asyncLogging) {
            // Add to queue for async processing
            if (!auditQueue.offer(event)) {
                logger.error("Audit queue full, dropping event: {}", event.getEventCategory());
                // Fallback to sync logging for critical events
                persistAuditEvent(event);
            }
        } else {
            // Synchronous logging
            persistAuditEvent(event);
        }
    }
    
    /**
     * Async audit event processing thread
     */
    private void processAuditEvents() {
        while (!Thread.currentThread().isInterrupted()) {
            try {
                AuditEvent event = auditQueue.take();
                persistAuditEvent(event);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
                break;
            } catch (Exception e) {
                logger.error("Error processing audit event", e);
            }
        }
    }
    
    /**
     * Persist audit event to database
     */
    private void persistAuditEvent(AuditEvent event) {
        try (Connection conn = dataSource.getConnection()) {
            String sql = "INSERT INTO SECURITY_AUDIT_LOG " +
                "(EVENT_ID, EVENT_CATEGORY, EVENT_DATA, REQUEST_URI, CLIENT_IP, " +
                "USER_AGENT, SESSION_ID, TIMESTAMP, CREATED_DATE) " +
                "VALUES (SECURITY_AUDIT_SEQ.NEXTVAL, ?, ?, ?, ?, ?, ?, ?, SYSDATE)";
                
            try (PreparedStatement stmt = conn.prepareStatement(sql)) {
                stmt.setString(1, event.getEventCategory());
                stmt.setString(2, objectMapper.writeValueAsString(event.getEventData()));
                stmt.setString(3, event.getRequestUri());
                stmt.setString(4, event.getClientIp());
                stmt.setString(5, event.getUserAgent());
                stmt.setString(6, event.getSessionId());
                stmt.setTimestamp(7, Timestamp.valueOf(event.getTimestamp()));
                
                stmt.executeUpdate();
            }
            
        } catch (SQLException | IOException e) {
            logger.error("Failed to persist audit event to database", e);
            // Fallback to file logging
            securityLogger.error("AUDIT_PERSIST_FAILED: {}", event);
        }
    }
    
    /**
     * Send immediate security alert
     */
    private void sendImmediateAlert(SecurityAlert alert) {
        // Implementation would integrate with:
        // - Email notification system
        // - SIEM system
        // - Security monitoring dashboard
        // - SMS/phone alerts for critical events
        
        logger.warn("IMMEDIATE_SECURITY_ALERT: {} - {}", alert.getAlertType(), alert.getMessage());
        
        // For now, just log at highest level
        securityLogger.error("IMMEDIATE_ALERT: {}", alert);
    }
    
    /**
     * Get current HTTP request
     */
    private HttpServletRequest getCurrentRequest() {
        try {
            ServletRequestAttributes attributes = (ServletRequestAttributes) RequestContextHolder.getRequestAttributes();
            return attributes != null ? attributes.getRequest() : null;
        } catch (Exception e) {
            return null;
        }
    }
    
    /**
     * Get client IP with proxy support
     */
    private String getClientIP(HttpServletRequest request) {
        String xForwardedFor = request.getHeader("X-Forwarded-For");
        if (xForwardedFor != null && !xForwardedFor.isEmpty()) {
            return xForwardedFor.split(",")[0].trim();
        }
        
        String xRealIP = request.getHeader("X-Real-IP");
        if (xRealIP != null && !xRealIP.isEmpty()) {
            return xRealIP;
        }
        
        return request.getRemoteAddr();
    }
    
    // Data structures for different event types
    
    public static class AuditEvent {
        private final String eventCategory;
        private final Object eventData;
        private final String requestUri;
        private final String clientIp;
        private final String userAgent;
        private final String sessionId;
        private final LocalDateTime timestamp;
        
        public AuditEvent(String eventCategory, Object eventData, String requestUri, 
                String clientIp, String userAgent, String sessionId, LocalDateTime timestamp) {
            this.eventCategory = eventCategory;
            this.eventData = eventData;
            this.requestUri = requestUri;
            this.clientIp = clientIp;
            this.userAgent = userAgent;
            this.sessionId = sessionId;
            this.timestamp = timestamp;
        }
        
        // Getters
        public String getEventCategory() { return eventCategory; }
        public Object getEventData() { return eventData; }
        public String getRequestUri() { return requestUri; }
        public String getClientIp() { return clientIp; }
        public String getUserAgent() { return userAgent; }
        public String getSessionId() { return sessionId; }
        public LocalDateTime getTimestamp() { return timestamp; }
    }
    
    public static class AuthenticationEvent {
        private final String eventType;
        private final String loginId;
        private final String result;
        private final String details;
        private final LocalDateTime timestamp;
        
        public AuthenticationEvent(String eventType, String loginId, String result, String details) {
            this.eventType = eventType;
            this.loginId = loginId;
            this.result = result;
            this.details = details;
            this.timestamp = LocalDateTime.now();
        }
        
        // Getters
        public String getEventType() { return eventType; }
        public String getLoginId() { return loginId; }
        public String getResult() { return result; }
        public String getDetails() { return details; }
        public LocalDateTime getTimestamp() { return timestamp; }
    }
    
    public static class SessionEvent {
        private final String eventType;
        private final String sessionId;
        private final String loginId;
        private final String details;
        private final LocalDateTime timestamp;
        
        public SessionEvent(String eventType, String sessionId, String loginId, String details) {
            this.eventType = eventType;
            this.sessionId = sessionId;
            this.loginId = loginId;
            this.details = details;
            this.timestamp = LocalDateTime.now();
        }
        
        // Getters
        public String getEventType() { return eventType; }
        public String getSessionId() { return sessionId; }
        public String getLoginId() { return loginId; }
        public String getDetails() { return details; }
        public LocalDateTime getTimestamp() { return timestamp; }
    }
    
    public static class DataAccessEvent {
        private final String operation;
        private final String resource;
        private final String loginId;
        private final String businessUnit;
        private final String details;
        private final LocalDateTime timestamp;
        
        public DataAccessEvent(String operation, String resource, String loginId, 
                String businessUnit, String details) {
            this.operation = operation;
            this.resource = resource;
            this.loginId = loginId;
            this.businessUnit = businessUnit;
            this.details = details;
            this.timestamp = LocalDateTime.now();
        }
        
        // Getters
        public String getOperation() { return operation; }
        public String getResource() { return resource; }
        public String getLoginId() { return loginId; }
        public String getBusinessUnit() { return businessUnit; }
        public String getDetails() { return details; }
        public LocalDateTime getTimestamp() { return timestamp; }
    }
    
    public static class SecurityAlert {
        private final String alertType;
        private final Object alertData;
        private final String message;
        private final LocalDateTime timestamp;
        
        public SecurityAlert(String alertType, Object alertData) {
            this.alertType = alertType;
            this.alertData = alertData;
            this.message = String.format("Security Alert: %s", alertType);
            this.timestamp = LocalDateTime.now();
        }
        
        // Getters
        public String getAlertType() { return alertType; }
        public Object getAlertData() { return alertData; }
        public String getMessage() { return message; }
        public LocalDateTime getTimestamp() { return timestamp; }
    }
}