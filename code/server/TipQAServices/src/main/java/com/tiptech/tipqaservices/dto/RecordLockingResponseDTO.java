// LINT_TAG 737379192AE6D9069039459FBF87D1A92BC2D9789B1DBB1772B9E008406A6B85
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class RecordLockingResponseDTO extends BaseDTO{
    
    private boolean success;
    private RecordLockStatusDTO lockStatus;

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public RecordLockStatusDTO getLockStatus() {
        return lockStatus;
    }

    public void setLockStatus(RecordLockStatusDTO lockStatus) {
        this.lockStatus = lockStatus;
    }
    
}
