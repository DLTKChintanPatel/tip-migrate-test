package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class LockValidationResponseDTO extends BaseDTO {
    
    private Boolean canSave;
    private String validationResult; // SUCCESS, VERSION_CONFLICT, LOCK_EXPIRED, NO_LOCK
    private String conflictReason;
    private Long expectedRecordVersion;
    private Long actualRecordVersion;
    private Boolean requiresRefresh;
    private String refreshAction; // REFRESH_REQUIRED, MERGE_CHANGES, FORCE_SAVE
    private List<String> conflictFields;
    private LockHolderInfoDTO currentLockHolder;
    
    // Constructor
    public LockValidationResponseDTO() {
        super();
    }
    
    public LockValidationResponseDTO(Boolean canSave, String validationResult) {
        super();
        this.canSave = canSave;
        this.validationResult = validationResult;
    }
    
    // Getters and Setters
    public Boolean getCanSave() {
        return canSave;
    }
    
    public void setCanSave(Boolean canSave) {
        this.canSave = canSave;
    }
    
    public String getValidationResult() {
        return validationResult;
    }
    
    public void setValidationResult(String validationResult) {
        this.validationResult = validationResult;
    }
    
    public String getConflictReason() {
        return conflictReason;
    }
    
    public void setConflictReason(String conflictReason) {
        this.conflictReason = conflictReason;
    }
    
    public Long getExpectedRecordVersion() {
        return expectedRecordVersion;
    }
    
    public void setExpectedRecordVersion(Long expectedRecordVersion) {
        this.expectedRecordVersion = expectedRecordVersion;
    }
    
    public Long getActualRecordVersion() {
        return actualRecordVersion;
    }
    
    public void setActualRecordVersion(Long actualRecordVersion) {
        this.actualRecordVersion = actualRecordVersion;
    }
    
    public Boolean getRequiresRefresh() {
        return requiresRefresh;
    }
    
    public void setRequiresRefresh(Boolean requiresRefresh) {
        this.requiresRefresh = requiresRefresh;
    }
    
    public String getRefreshAction() {
        return refreshAction;
    }
    
    public void setRefreshAction(String refreshAction) {
        this.refreshAction = refreshAction;
    }
    
    public List<String> getConflictFields() {
        return conflictFields;
    }
    
    public void setConflictFields(List<String> conflictFields) {
        this.conflictFields = conflictFields;
    }
    
    public LockHolderInfoDTO getCurrentLockHolder() {
        return currentLockHolder;
    }
    
    public void setCurrentLockHolder(LockHolderInfoDTO currentLockHolder) {
        this.currentLockHolder = currentLockHolder;
    }
    
    @Override
    public String toString() {
        return "LockValidationResponseDTO{" +
                "canSave=" + canSave +
                ", validationResult='" + validationResult + '\'' +
                ", conflictReason='" + conflictReason + '\'' +
                ", requiresRefresh=" + requiresRefresh +
                '}';
    }
}