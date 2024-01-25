// LINT_TAG C3975DAB88E5A63C7FB50999A92B249E6775705980B9050A8188B8A0450F5AEC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author lgh
 */
public class RskTypeUpdateSaveRequestDTO extends BaseRequestDTO {

    private RskTypeDTO rskTypeRecord;
    private boolean isNew;
    private Boolean useHistory;


    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
    public RskTypeDTO getRskTypeRecord() {
        return rskTypeRecord;
    }


    public void setRskTypeRecord(RskTypeDTO rskTypeRecord) {
        this.rskTypeRecord = rskTypeRecord;
    }

    public boolean isNew() {
        return isNew;
    }

    public void setNew(boolean aNew) {
        isNew = aNew;
    }

    public Boolean getUseHistory() {
        return useHistory;
    }

    public void setUseHistory(Boolean useHistory) {
        this.useHistory = useHistory;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
