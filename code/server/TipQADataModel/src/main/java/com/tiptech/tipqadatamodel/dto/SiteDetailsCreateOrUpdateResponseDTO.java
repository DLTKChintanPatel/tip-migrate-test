// LINT_TAG 1DD190587FB2107E4094A1C92C6241FE2CB3A3B4C6AB47DF052E107B2C3D13A6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GVendorSites;

/**
 *
 * @author jmc
 */
public class SiteDetailsCreateOrUpdateResponseDTO extends BaseDTO{
    private boolean isSuccess;
    private GVendorSites smRecord;

    public boolean isIsSuccess() {
        return isSuccess;
    }

    public void setIsSuccess(boolean isSuccess) {
        this.isSuccess = isSuccess;
    }

    public GVendorSites getSmRecord() {
        return smRecord;
    }

    public void setSmRecord(GVendorSites smRecord) {
        this.smRecord = smRecord;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    @Override
    public String toString() {
        return "SiteDetailsCreateOrUpdateResponseDTO{" + "isSuccess=" + isSuccess + ", smRecord=" + smRecord + '}';
    }
    
}
