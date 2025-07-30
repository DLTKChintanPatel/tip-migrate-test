package com.tiptech.tipqaservices.redis.model;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.time.LocalDateTime;
import java.util.Objects;

public class LockConflictEvent {
    
    public enum ConflictType {
        ATTEMPT_ON_LOCKED_RECORD,
        STALE_VERSION_DETECTED,
        SESSION_TIMEOUT_OVERRIDE,
        CONCURRENT_MODIFICATION
    }
    
    private final String recordId;
    private final String conflictingUserId;
    private final String conflictingSessionId;
    private final String currentLockOwnerUserId;
    private final String currentLockOwnerSessionId;
    private final ConflictType conflictType;
    private final LocalDateTime timestamp;
    private final String serverInstanceId;
    private final String recordType;
    private final Long attemptedVersion;
    private final Long currentVersion;
    private final String conflictMessage;
    
    @JsonCreator
    public LockConflictEvent(
            @JsonProperty("recordId") String recordId,
            @JsonProperty("conflictingUserId") String conflictingUserId,
            @JsonProperty("conflictingSessionId") String conflictingSessionId,
            @JsonProperty("currentLockOwnerUserId") String currentLockOwnerUserId,
            @JsonProperty("currentLockOwnerSessionId") String currentLockOwnerSessionId,
            @JsonProperty("conflictType") ConflictType conflictType,
            @JsonProperty("timestamp") LocalDateTime timestamp,
            @JsonProperty("serverInstanceId") String serverInstanceId,
            @JsonProperty("recordType") String recordType,
            @JsonProperty("attemptedVersion") Long attemptedVersion,
            @JsonProperty("currentVersion") Long currentVersion,
            @JsonProperty("conflictMessage") String conflictMessage) {
        this.recordId = recordId;
        this.conflictingUserId = conflictingUserId;
        this.conflictingSessionId = conflictingSessionId;
        this.currentLockOwnerUserId = currentLockOwnerUserId;
        this.currentLockOwnerSessionId = currentLockOwnerSessionId;
        this.conflictType = conflictType;
        this.timestamp = timestamp;
        this.serverInstanceId = serverInstanceId;
        this.recordType = recordType;
        this.attemptedVersion = attemptedVersion;
        this.currentVersion = currentVersion;
        this.conflictMessage = conflictMessage;
    }
    
    public String getRecordId() {
        return recordId;
    }
    
    public String getConflictingUserId() {
        return conflictingUserId;
    }
    
    public String getConflictingSessionId() {
        return conflictingSessionId;
    }
    
    public String getCurrentLockOwnerUserId() {
        return currentLockOwnerUserId;
    }
    
    public String getCurrentLockOwnerSessionId() {
        return currentLockOwnerSessionId;
    }
    
    public ConflictType getConflictType() {
        return conflictType;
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
    
    public Long getAttemptedVersion() {
        return attemptedVersion;
    }
    
    public Long getCurrentVersion() {
        return currentVersion;
    }
    
    public String getConflictMessage() {
        return conflictMessage;
    }
    
    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        LockConflictEvent that = (LockConflictEvent) o;
        return Objects.equals(recordId, that.recordId) &&
               Objects.equals(conflictingUserId, that.conflictingUserId) &&
               Objects.equals(conflictingSessionId, that.conflictingSessionId) &&
               Objects.equals(currentLockOwnerUserId, that.currentLockOwnerUserId) &&
               Objects.equals(currentLockOwnerSessionId, that.currentLockOwnerSessionId) &&
               conflictType == that.conflictType &&
               Objects.equals(timestamp, that.timestamp) &&
               Objects.equals(serverInstanceId, that.serverInstanceId) &&
               Objects.equals(recordType, that.recordType) &&
               Objects.equals(attemptedVersion, that.attemptedVersion) &&
               Objects.equals(currentVersion, that.currentVersion) &&
               Objects.equals(conflictMessage, that.conflictMessage);
    }
    
    @Override
    public int hashCode() {
        return Objects.hash(recordId, conflictingUserId, conflictingSessionId,
                          currentLockOwnerUserId, currentLockOwnerSessionId, conflictType,
                          timestamp, serverInstanceId, recordType, attemptedVersion,
                          currentVersion, conflictMessage);
    }
    
    @Override
    public String toString() {
        return "LockConflictEvent{" +
                "recordId='" + recordId + '\'' +
                ", conflictingUserId='" + conflictingUserId + '\'' +
                ", conflictingSessionId='" + conflictingSessionId + '\'' +
                ", currentLockOwnerUserId='" + currentLockOwnerUserId + '\'' +
                ", currentLockOwnerSessionId='" + currentLockOwnerSessionId + '\'' +
                ", conflictType=" + conflictType +
                ", timestamp=" + timestamp +
                ", serverInstanceId='" + serverInstanceId + '\'' +
                ", recordType='" + recordType + '\'' +
                ", attemptedVersion=" + attemptedVersion +
                ", currentVersion=" + currentVersion +
                ", conflictMessage='" + conflictMessage + '\'' +
                '}';
    }
}