// LINT_TAG B6B6523A527C32D3EEA2CC23C81C5410B66111C39E1C8822FA9663C6294A5DC4
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.util.EnumTypes.MESSAGE_TYPE;
import com.tiptech.tipqadatamodel.util.StringHelper;

public class BaseDTO {
    String message;
    private MESSAGE_TYPE messageType;
    private boolean success = true;  // Default to true for backward compatibility

    // Issue 2407204: Optimistic Locking Version Tracking
    private Long currentVersion;   // Latest version in database (for conflict messages)
    private Long expectedVersion;  // Version user had when loading (for conflict detection)
    private String lastModifiedBy; // User who last modified the record (for conflict messages)

    public BaseDTO() {
    }

    public BaseDTO(String message, MESSAGE_TYPE messageType) {
        this.message = message;
        this.messageType = messageType;
    }

    public MESSAGE_TYPE getMessageType() {
        if(messageType == null) {
            //TODO - Remove this block after setting the 
            //correct message type at all exception scenarios to ERROR
            this.messageType = MESSAGE_TYPE.ERROR;
        }
        return this.messageType;
    }
    
    public void setMessageType(MESSAGE_TYPE type) {
        this.messageType = type;
    }
    
    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
    
    public boolean validate() throws Exception {
        /**
         * TODO :
         * Consider an Interface instead of a base class
         * The variable message and the associated getters and setters 
         * makes sense for a Response DTO and not for a request DTO.
         */
        return true;
    }
    
    public boolean hasMessage() {
        return !StringHelper.isNullorEmpty(message);
    }

    // Issue 2407204: Success flag for operation status
    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    // Issue 2407204: Optimistic Locking Version Getters/Setters
    public Long getCurrentVersion() {
        return currentVersion;
    }

    public void setCurrentVersion(Long currentVersion) {
        this.currentVersion = currentVersion;
    }

    public Long getExpectedVersion() {
        return expectedVersion;
    }

    public void setExpectedVersion(Long expectedVersion) {
        this.expectedVersion = expectedVersion;
    }

    public String getLastModifiedBy() {
        return lastModifiedBy;
    }

    public void setLastModifiedBy(String lastModifiedBy) {
        this.lastModifiedBy = lastModifiedBy;
    }

}
