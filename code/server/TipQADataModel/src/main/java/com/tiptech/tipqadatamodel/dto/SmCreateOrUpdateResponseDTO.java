// LINT_TAG A02FBF5EEEF374AB373A2C81AF044947002EEF4468E65067D21069F61D1A9057
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GVendor;

/**
 *
 * @author jmc
 */
public class SmCreateOrUpdateResponseDTO extends BaseDTO{
    private boolean isSuccess;
    private GVendor smRecord;
    private boolean defualtSiteCreated;
    private boolean validationFailed;
    private String createdSiteCode;

    public boolean isIsSuccess() {
        return isSuccess;
    }

    public void setIsSuccess(boolean isSuccess) {
        this.isSuccess = isSuccess;
    }

    public GVendor getSmRecord() {
        return smRecord;
    }

    public void setSmRecord(GVendor smRecord) {
        this.smRecord = smRecord;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public boolean isDefualtSiteCreated() {
        return defualtSiteCreated;
    }

    public void setDefualtSiteCreated(boolean defualtSiteCreated) {
        this.defualtSiteCreated = defualtSiteCreated;
    }

    public boolean isValidationFailed() {
        return validationFailed;
    }

    public void setValidationFailed(boolean validationFailed) {
        this.validationFailed = validationFailed;
    }

    public String getCreatedSiteCode() {
        return createdSiteCode;
    }

    public void setCreatedSiteCode(String createdSiteCode) {
        this.createdSiteCode = createdSiteCode;
    }

    @Override
    public String toString() {
        return "SmCreateOrUpdateResponseDTO{" + "isSuccess=" + isSuccess + ", smRecord=" + smRecord + ", defualtSiteCreated=" + defualtSiteCreated + '}';
    }
    
    
}
