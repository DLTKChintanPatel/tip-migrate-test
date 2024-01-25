/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SrCommodityStatus;

/**
 *
 * @author jmc
 */
public class SrCommodityStatusSaveResponseDTO {
    
    private boolean isSuccess;
    private SrCommodityStatus smRecord;
    private String message;

    public SrCommodityStatusSaveResponseDTO() {
    }

    public boolean isIsSuccess() {
        return isSuccess;
    }

    public void setIsSuccess(boolean isSuccess) {
        this.isSuccess = isSuccess;
    }

    public SrCommodityStatus getSmRecord() {
        return smRecord;
    }

    public void setSmRecord(SrCommodityStatus smRecord) {
        this.smRecord = smRecord;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
    
    
}
