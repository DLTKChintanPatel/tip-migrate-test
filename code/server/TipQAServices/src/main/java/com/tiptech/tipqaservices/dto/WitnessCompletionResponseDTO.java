// LINT_TAG EFA65FFEBD89E9F03218E406F1059DA0CEB7FA80F1C51D53E190598BDB953802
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
