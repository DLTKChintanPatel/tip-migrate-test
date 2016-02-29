//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.dto;

public class RecordLockingResponseDTO extends BaseDTO {
    
    private boolean success;

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }   
}
