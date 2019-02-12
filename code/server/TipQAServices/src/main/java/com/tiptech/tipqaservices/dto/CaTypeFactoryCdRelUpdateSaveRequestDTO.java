// LINT_TAG 5E7481C6D0084CE23138BF3F1DB1ED1445E2B7CEA2A63FE23BCF762A793CD9D9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeFactoryCdRelDTO;

/**
 *
 * @author lgh
 */
public class CaTypeFactoryCdRelUpdateSaveRequestDTO extends BaseRequestDTO {

    private CaTypeFactoryCdRelDTO caTypeFactoryCdRelRecord;
    private boolean isNew;

    public CaTypeFactoryCdRelDTO getCaTypeFactoryCdRelRecord() {
        return caTypeFactoryCdRelRecord;
    }

    public void setCaTypeFactoryCdRelRecord(CaTypeFactoryCdRelDTO caTypeFactoryCdRelRecord) {
        this.caTypeFactoryCdRelRecord = caTypeFactoryCdRelRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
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

    @Override
    public String toString() {
        return "CaTypeFactoryCdRelUpdateSaveRequestDTO{" + "caTypeFactoryCdRelRecord=" + caTypeFactoryCdRelRecord + ", isNew=" + isNew + '}';
    }
    
}
