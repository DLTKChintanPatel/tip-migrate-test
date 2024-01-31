// LINT_TAG CA4092359CC23041D21E877A31A1BCF87D368DF1531936F75D120DE79086694C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeCauseCdRelDTO;

/**
 *
 * @author lgh
 */
public class CaTypeCauseCdRelUpdateSaveRequestDTO extends BaseRequestDTO {

    private CaTypeCauseCdRelDTO caTypeCauseCdRelRecord;
    private boolean isNew;

    public CaTypeCauseCdRelDTO getCaTypeCauseCdRelRecord() {
        return caTypeCauseCdRelRecord;
    }

    public void setCaTypeCauseCdRelRecord(CaTypeCauseCdRelDTO caTypeCauseCdRelRecord) {
        this.caTypeCauseCdRelRecord = caTypeCauseCdRelRecord;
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
        return "CaTypeCauseCdRelUpdateSaveRequestDTO{" + "caTypeCauseCdRelRecord=" + caTypeCauseCdRelRecord + ", isNew=" + isNew + '}';
    }
    
}
