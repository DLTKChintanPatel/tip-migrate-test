package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.time.LocalDateTime;
import java.util.UUID;

public class SyncMessageDTO {
    
    @JsonProperty("messageId")
    private String messageId;
    
    @JsonProperty("recordId")
    private String recordId;
    
    @JsonProperty("recordType")
    private String recordType;
    
    @JsonProperty("operation")
    private SyncOperation operation;
    
    @JsonProperty("userId")
    private String userId;
    
    @JsonProperty("sessionId")
    private String sessionId;
    
    @JsonProperty("timestamp")
    private LocalDateTime timestamp;
    
    @JsonProperty("sequenceNumber")
    private Long sequenceNumber;
    
    @JsonProperty("version")
    private Long version;
    
    @JsonProperty("data")
    private Object data;
    
    @JsonProperty("previousVersion")
    private Long previousVersion;
    
    @JsonProperty("conflictResolutionStrategy")
    private ConflictResolutionStrategy conflictResolutionStrategy;
    
    @JsonProperty("priority")
    private MessagePriority priority;
    
    @JsonProperty("retryCount")
    private Integer retryCount;
    
    @JsonProperty("checksum")
    private String checksum;
    
    public SyncMessageDTO() {
        this.messageId = UUID.randomUUID().toString();
        this.timestamp = LocalDateTime.now();
        this.priority = MessagePriority.NORMAL;
        this.retryCount = 0;
        this.conflictResolutionStrategy = ConflictResolutionStrategy.LAST_WRITE_WINS;
    }
    
    public enum SyncOperation {
        LOCK_ACQUIRE,
        LOCK_RELEASE,
        RECORD_UPDATE,
        RECORD_DELETE,
        HEARTBEAT,
        CONFLICT_RESOLUTION,
        SESSION_START,
        SESSION_END,
        FORCE_REFRESH
    }
    
    public enum ConflictResolutionStrategy {
        LAST_WRITE_WINS,
        FIRST_WRITE_WINS,
        MERGE_STRATEGY,
        USER_DECISION_REQUIRED,
        VERSION_BASED
    }
    
    public enum MessagePriority {
        HIGH,
        NORMAL,
        LOW
    }

    // Getters and Setters
    public String getMessageId() {
        return messageId;
    }

    public void setMessageId(String messageId) {
        this.messageId = messageId;
    }

    public String getRecordId() {
        return recordId;
    }

    public void setRecordId(String recordId) {
        this.recordId = recordId;
    }

    public String getRecordType() {
        return recordType;
    }

    public void setRecordType(String recordType) {
        this.recordType = recordType;
    }

    public SyncOperation getOperation() {
        return operation;
    }

    public void setOperation(SyncOperation operation) {
        this.operation = operation;
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public String getSessionId() {
        return sessionId;
    }

    public void setSessionId(String sessionId) {
        this.sessionId = sessionId;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }

    public Long getSequenceNumber() {
        return sequenceNumber;
    }

    public void setSequenceNumber(Long sequenceNumber) {
        this.sequenceNumber = sequenceNumber;
    }

    public Long getVersion() {
        return version;
    }

    public void setVersion(Long version) {
        this.version = version;
    }

    public Object getData() {
        return data;
    }

    public void setData(Object data) {
        this.data = data;
    }

    public Long getPreviousVersion() {
        return previousVersion;
    }

    public void setPreviousVersion(Long previousVersion) {
        this.previousVersion = previousVersion;
    }

    public ConflictResolutionStrategy getConflictResolutionStrategy() {
        return conflictResolutionStrategy;
    }

    public void setConflictResolutionStrategy(ConflictResolutionStrategy conflictResolutionStrategy) {
        this.conflictResolutionStrategy = conflictResolutionStrategy;
    }

    public MessagePriority getPriority() {
        return priority;
    }

    public void setPriority(MessagePriority priority) {
        this.priority = priority;
    }

    public Integer getRetryCount() {
        return retryCount;
    }

    public void setRetryCount(Integer retryCount) {
        this.retryCount = retryCount;
    }

    public String getChecksum() {
        return checksum;
    }

    public void setChecksum(String checksum) {
        this.checksum = checksum;
    }
    
    public String getChannelName() {
        return "sync_" + recordType + "_" + recordId;
    }
    
    @Override
    public String toString() {
        return "SyncMessageDTO{" +
                "messageId='" + messageId + '\'' +
                ", recordId='" + recordId + '\'' +
                ", recordType='" + recordType + '\'' +
                ", operation=" + operation +
                ", userId='" + userId + '\'' +
                ", timestamp=" + timestamp +
                ", sequenceNumber=" + sequenceNumber +
                '}';
    }
}