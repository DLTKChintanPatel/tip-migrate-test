/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;

/**
 *
 * @author jmc
 */
public class GBusinessUnitResponseDTO {
 
    private boolean isSuccess;
    private GBusinessUnit buRecord;
    private String message;

    public GBusinessUnitResponseDTO() {
    }

    public boolean isIsSuccess() {
        return isSuccess;
    }

    public void setIsSuccess(boolean isSuccess) {
        this.isSuccess = isSuccess;
    }

    public GBusinessUnit getBuRecord() {
        return buRecord;
    }

    public void setBuRecord(GBusinessUnit buRecord) {
        this.buRecord = buRecord;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
    
    
}
