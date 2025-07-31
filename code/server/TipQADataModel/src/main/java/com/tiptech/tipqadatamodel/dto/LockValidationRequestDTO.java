package com.tiptech.tipqadatamodel.dto;

public class LockValidationRequestDTO extends BaseDTO {
    
    private String recordType;
    private String recordId;
    private String sessionId;
    private Long currentRecordVersion;
    private String saveAction; // SAVE, UPDATE, DELETE
    
    // Constructor
    public LockValidationRequestDTO() {
        super();
    }
    
    public LockValidationRequestDTO(String recordType, String recordId, String sessionId, Long currentRecordVersion) {
        super();
        this.recordType = recordType;
        this.recordId = recordId;
        this.sessionId = sessionId;
        this.currentRecordVersion = currentRecordVersion;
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
    
    public Long getCurrentRecordVersion() {
        return currentRecordVersion;
    }
    
    public void setCurrentRecordVersion(Long currentRecordVersion) {
        this.currentRecordVersion = currentRecordVersion;
    }
    
    public String getSaveAction() {
        return saveAction;
    }
    
    public void setSaveAction(String saveAction) {
        this.saveAction = saveAction;
    }
    
    @Override
    public String toString() {
        return "LockValidationRequestDTO{" +
                "recordType='" + recordType + '\'' +
                ", recordId='" + recordId + '\'' +
                ", sessionId='" + sessionId + '\'' +
                ", currentRecordVersion=" + currentRecordVersion +
                ", saveAction='" + saveAction + '\'' +
                '}';
    }
}