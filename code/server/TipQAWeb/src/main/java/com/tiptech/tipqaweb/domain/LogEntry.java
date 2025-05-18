package com.tiptech.tipqaweb.domain;

import java.util.Date;
import java.util.Map;

/**
 * Domain class representing a client log entry
 */
public class LogEntry {
    private String timestamp;
    private Integer level;
    private String category;
    private String message;
    private Object data;
    private String userId;
    private String userName;
    private String component;
    private String sessionId;
    private Map<String, Object> context;
    private LogErrorInfo error;

    // For Jackson deserialization
    public LogEntry() {
    }

    // Getters and setters
    public String getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(String timestamp) {
        this.timestamp = timestamp;
    }

    public Integer getLevel() {
        return level;
    }

    public void setLevel(Integer level) {
        this.level = level;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public Object getData() {
        return data;
    }

    public void setData(Object data) {
        this.data = data;
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public String getUserName() {
        return userName;
    }

    public void setUserName(String userName) {
        this.userName = userName;
    }

    public String getComponent() {
        return component;
    }

    public void setComponent(String component) {
        this.component = component;
    }

    public String getSessionId() {
        return sessionId;
    }

    public void setSessionId(String sessionId) {
        this.sessionId = sessionId;
    }

    public Map<String, Object> getContext() {
        return context;
    }

    public void setContext(Map<String, Object> context) {
        this.context = context;
    }

    public LogErrorInfo getError() {
        return error;
    }

    public void setError(LogErrorInfo error) {
        this.error = error;
    }

    /**
     * Convert the timestamp string to a Date
     * @return Date object or null if parsing fails
     */
    public Date getTimestampAsDate() {
        try {
            // ISO 8601 format: 2023-05-17T14:30:45.123Z
            return new Date(java.time.Instant.parse(timestamp).toEpochMilli());
        } catch (Exception e) {
            return null;
        }
    }

    /**
     * Get the log level name
     * @return String representation of log level
     */
    public String getLevelName() {
        if (level == null) {
            return "UNKNOWN";
        }
        
        switch (level) {
            case 0: return "TRACE";
            case 1: return "DEBUG";
            case 2: return "INFO";
            case 3: return "WARN";
            case 4: return "ERROR";
            case 5: return "FATAL";
            default: return "UNKNOWN";
        }
    }

    /**
     * Helper class for error information in log entries
     */
    public static class LogErrorInfo {
        private String name;
        private String message;
        private String stack;
        private String code;

        // For Jackson deserialization
        public LogErrorInfo() {
        }

        // Getters and setters
        public String getName() {
            return name;
        }

        public void setName(String name) {
            this.name = name;
        }

        public String getMessage() {
            return message;
        }

        public void setMessage(String message) {
            this.message = message;
        }

        public String getStack() {
            return stack;
        }

        public void setStack(String stack) {
            this.stack = stack;
        }

        public String getCode() {
            return code;
        }

        public void setCode(String code) {
            this.code = code;
        }
    }
}