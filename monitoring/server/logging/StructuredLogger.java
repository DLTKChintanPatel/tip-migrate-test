package com.tiptech.tipqaweb.logging;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

/**
 * Structured JSON logger for the TIP application.
 * Provides consistent, searchable logging with correlation IDs and contextual information.
 */
@Component
public class StructuredLogger {

    private static final Logger logger = LogManager.getLogger(StructuredLogger.class);
    private final ObjectMapper objectMapper;
    private final ThreadLocal<LogContext> contextThreadLocal = new ThreadLocal<>();

    public StructuredLogger(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    /**
     * Sets the logging context for the current thread
     */
    public void setContext(LogContext context) {
        contextThreadLocal.set(context);
    }

    /**
     * Gets the current logging context, creating one if none exists
     */
    public LogContext getContext() {
        LogContext context = contextThreadLocal.get();
        if (context == null) {
            context = new LogContext();
            contextThreadLocal.set(context);
        }
        return context;
    }

    /**
     * Clears the logging context for the current thread
     */
    public void clearContext() {
        contextThreadLocal.remove();
    }

    /**
     * Logs an informational event
     */
    public void info(String eventType, String message) {
        log("INFO", eventType, message, null, null);
    }

    /**
     * Logs an informational event with additional data
     */
    public void info(String eventType, String message, Map<String, Object> data) {
        log("INFO", eventType, message, data, null);
    }

    /**
     * Logs a warning event
     */
    public void warn(String eventType, String message) {
        log("WARN", eventType, message, null, null);
    }

    /**
     * Logs a warning event with additional data
     */
    public void warn(String eventType, String message, Map<String, Object> data) {
        log("WARN", eventType, message, data, null);
    }

    /**
     * Logs an error event
     */
    public void error(String eventType, String message, Throwable throwable) {
        log("ERROR", eventType, message, null, throwable);
    }

    /**
     * Logs an error event with additional data
     */
    public void error(String eventType, String message, Map<String, Object> data, Throwable throwable) {
        log("ERROR", eventType, message, data, throwable);
    }

    /**
     * Logs a debug event (only in debug mode)
     */
    public void debug(String eventType, String message) {
        if (logger.isDebugEnabled()) {
            log("DEBUG", eventType, message, null, null);
        }
    }

    /**
     * Logs a debug event with additional data
     */
    public void debug(String eventType, String message, Map<String, Object> data) {
        if (logger.isDebugEnabled()) {
            log("DEBUG", eventType, message, data, null);
        }
    }

    /**
     * Core logging method that creates structured JSON log entries
     */
    private void log(String level, String eventType, String message, Map<String, Object> data, Throwable throwable) {
        try {
            LogContext context = getContext();
            Map<String, Object> logEntry = new HashMap<>();
            
            // Core log entry fields
            logEntry.put("timestamp", Instant.now().toString());
            logEntry.put("level", level);
            logEntry.put("eventType", eventType);
            logEntry.put("message", message);
            
            // Context information
            logEntry.put("correlationId", context.getCorrelationId());
            if (context.getUserId() != null) {
                logEntry.put("userId", context.getUserId());
            }
            if (context.getSessionId() != null) {
                logEntry.put("sessionId", context.getSessionId());
            }
            if (context.getBusinessUnit() != null) {
                logEntry.put("businessUnit", context.getBusinessUnit());
            }
            if (context.getModuleCode() != null) {
                logEntry.put("moduleCode", context.getModuleCode());
            }
            if (context.getRecordId() != null) {
                logEntry.put("recordId", context.getRecordId());
            }
            
            // Additional data
            if (data != null && !data.isEmpty()) {
                logEntry.put("data", data);
            }
            
            // Exception information
            if (throwable != null) {
                Map<String, Object> exceptionInfo = new HashMap<>();
                exceptionInfo.put("class", throwable.getClass().getSimpleName());
                exceptionInfo.put("message", throwable.getMessage());
                exceptionInfo.put("stackTrace", getStackTraceAsString(throwable));
                logEntry.put("exception", exceptionInfo);
            }
            
            // System information
            logEntry.put("thread", Thread.currentThread().getName());
            logEntry.put("logger", "StructuredLogger");
            
            // Convert to JSON and log
            String jsonLog = objectMapper.writeValueAsString(logEntry);
            
            switch (level) {
                case "DEBUG":
                    logger.debug(jsonLog);
                    break;
                case "INFO":
                    logger.info(jsonLog);
                    break;
                case "WARN":
                    logger.warn(jsonLog);
                    break;
                case "ERROR":
                    logger.error(jsonLog);
                    break;
                default:
                    logger.info(jsonLog);
            }
            
        } catch (Exception e) {
            // Fallback to simple logging if JSON serialization fails
            logger.error("Failed to create structured log entry: " + e.getMessage(), e);
            logger.error("Original message: " + message);
        }
    }

    /**
     * Converts stack trace to string representation
     */
    private String getStackTraceAsString(Throwable throwable) {
        java.io.StringWriter sw = new java.io.StringWriter();
        java.io.PrintWriter pw = new java.io.PrintWriter(sw);
        throwable.printStackTrace(pw);
        return sw.toString();
    }

    /**
     * Creates a new correlation ID for request tracking
     */
    public String generateCorrelationId() {
        return UUID.randomUUID().toString();
    }

    /**
     * Context class for maintaining logging context across method calls
     */
    public static class LogContext {
        private String correlationId;
        private String userId;
        private String sessionId;
        private String businessUnit;
        private String moduleCode;
        private String recordId;
        private String requestPath;
        private String clientIp;

        public LogContext() {
            this.correlationId = UUID.randomUUID().toString();
        }

        public LogContext(String correlationId) {
            this.correlationId = correlationId != null ? correlationId : UUID.randomUUID().toString();
        }

        // Getters and setters
        public String getCorrelationId() {
            return correlationId;
        }

        public LogContext setCorrelationId(String correlationId) {
            this.correlationId = correlationId;
            return this;
        }

        public String getUserId() {
            return userId;
        }

        public LogContext setUserId(String userId) {
            this.userId = userId;
            return this;
        }

        public String getSessionId() {
            return sessionId;
        }

        public LogContext setSessionId(String sessionId) {
            this.sessionId = sessionId;
            return this;
        }

        public String getBusinessUnit() {
            return businessUnit;
        }

        public LogContext setBusinessUnit(String businessUnit) {
            this.businessUnit = businessUnit;
            return this;
        }

        public String getModuleCode() {
            return moduleCode;
        }

        public LogContext setModuleCode(String moduleCode) {
            this.moduleCode = moduleCode;
            return this;
        }

        public String getRecordId() {
            return recordId;
        }

        public LogContext setRecordId(String recordId) {
            this.recordId = recordId;
            return this;
        }

        public String getRequestPath() {
            return requestPath;
        }

        public LogContext setRequestPath(String requestPath) {
            this.requestPath = requestPath;
            return this;
        }

        public String getClientIp() {
            return clientIp;
        }

        public LogContext setClientIp(String clientIp) {
            this.clientIp = clientIp;
            return this;
        }
    }
}