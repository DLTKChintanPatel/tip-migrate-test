package com.tiptech.tipqaservices.redis.model;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.time.LocalDateTime;
import java.util.Objects;

public class LockRecordEvent {
    
    public enum EventType {
        LOCK_ACQUIRED,
        LOCK_RELEASED,
        LOCK_CONFLICT,
        LOCK_HEARTBEAT
    }
    
    private final String recordId;
    private final String userId;
    private final String sessionId;
    private final EventType eventType;
    private final LocalDateTime timestamp;
    private final String serverInstanceId;
    private final String recordType;
    private final Long recordVersion;
    
    @JsonCreator
    public LockRecordEvent(
            @JsonProperty("recordId") String recordId,
            @JsonProperty("userId") String userId,
            @JsonProperty("sessionId") String sessionId,
            @JsonProperty("eventType") EventType eventType,
            @JsonProperty("timestamp") LocalDateTime timestamp,
            @JsonProperty("serverInstanceId") String serverInstanceId,
            @JsonProperty("recordType") String recordType,
            @JsonProperty("recordVersion") Long recordVersion) {
        this.recordId = recordId;
        this.userId = userId;
        this.sessionId = sessionId;
        this.eventType = eventType;
        this.timestamp = timestamp;
        this.serverInstanceId = serverInstanceId;
        this.recordType = recordType;
        this.recordVersion = recordVersion;
    }
    
    public String getRecordId() {
        return recordId;
    }
    
    public String getUserId() {
        return userId;
    }
    
    public String getSessionId() {
        return sessionId;
    }
    
    public EventType getEventType() {
        return eventType;
    }
    
    public LocalDateTime getTimestamp() {
        return timestamp;
    }
    
    public String getServerInstanceId() {
        return serverInstanceId;
    }
    
    public String getRecordType() {
        return recordType;
    }
    
    public Long getRecordVersion() {
        return recordVersion;
    }
    
    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        LockRecordEvent that = (LockRecordEvent) o;
        return Objects.equals(recordId, that.recordId) &&
               Objects.equals(userId, that.userId) &&
               Objects.equals(sessionId, that.sessionId) &&
               eventType == that.eventType &&
               Objects.equals(timestamp, that.timestamp) &&
               Objects.equals(serverInstanceId, that.serverInstanceId) &&
               Objects.equals(recordType, that.recordType) &&
               Objects.equals(recordVersion, that.recordVersion);
    }
    
    @Override
    public int hashCode() {
        return Objects.hash(recordId, userId, sessionId, eventType, timestamp, 
                          serverInstanceId, recordType, recordVersion);
    }
    
    @Override
    public String toString() {
        return "LockRecordEvent{" +
                "recordId='" + recordId + '\'' +
                ", userId='" + userId + '\'' +
                ", sessionId='" + sessionId + '\'' +
                ", eventType=" + eventType +
                ", timestamp=" + timestamp +
                ", serverInstanceId='" + serverInstanceId + '\'' +
                ", recordType='" + recordType + '\'' +
                ", recordVersion=" + recordVersion +
                '}';
    }
}