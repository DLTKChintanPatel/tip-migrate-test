// LINT_TAG B423B85FBD7580BC3E3F0E115F2A8539307C7832F4A99BB412D19E2655C4D599
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class WitnessCompletionResponseDTO extends BaseDTO {
    
    private boolean success;
    private boolean isOperationStatusChanged;
    private String changedOperationStatus;

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public boolean isOperationStatusChanged() {
        return isOperationStatusChanged;
    }

    public void setOperationStatusChanged(boolean operationStatusChanged) {
        isOperationStatusChanged = operationStatusChanged;
    }

    public String getChangedOperationStatus() {
        return changedOperationStatus;
    }

    public void setChangedOperationStatus(String changedOperationStatus) {
        this.changedOperationStatus = changedOperationStatus;
    }
}
