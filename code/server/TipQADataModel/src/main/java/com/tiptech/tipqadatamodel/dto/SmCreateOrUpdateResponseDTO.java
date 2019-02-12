// LINT_TAG 233B3EF92EED84AFD4D3D9498CC0AFC322DD07CFDDEAD4B177BDA12C028D1EF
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

    @Override
    public String toString() {
        return "SmCreateOrUpdateResponseDTO{" + "isSuccess=" + isSuccess + ", smRecord=" + smRecord + ", defualtSiteCreated=" + defualtSiteCreated + '}';
    }
    
    
}
