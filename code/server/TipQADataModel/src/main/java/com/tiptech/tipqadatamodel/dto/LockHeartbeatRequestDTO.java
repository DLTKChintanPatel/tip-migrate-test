package com.tiptech.tipqadatamodel.dto;

public class LockHeartbeatRequestDTO extends BaseDTO {
    
    private String recordType;
    private String recordId;
    private String sessionId;
    
    // Constructor
    public LockHeartbeatRequestDTO() {
        super();
    }
    
    public LockHeartbeatRequestDTO(String recordType, String recordId, String sessionId) {
        super();
        this.recordType = recordType;
        this.recordId = recordId;
        this.sessionId = sessionId;
    }
    
    // Getters and Setters
    public String getRecordType() {
        return recordType;
    }
    
    public void setRecordType(String recordType) {
        this.recordType = recordType;
    }
    
    public String getRecordId() {
        return recordId;
    }
    
    public void setRecordId(String recordId) {
        this.recordId = recordId;
    }
    
    public String getSessionId() {
        return sessionId;
    }
    
    public void setSessionId(String sessionId) {
        this.sessionId = sessionId;
    }
    
    @Override
    public String toString() {
        return "LockHeartbeatRequestDTO{" +
                "recordType='" + recordType + '\'' +
                ", recordId='" + recordId + '\'' +
                ", sessionId='" + sessionId + '\'' +
                '}';
    }
}