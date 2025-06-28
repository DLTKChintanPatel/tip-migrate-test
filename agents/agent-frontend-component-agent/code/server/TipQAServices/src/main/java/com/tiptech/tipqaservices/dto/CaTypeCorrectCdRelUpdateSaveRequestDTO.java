// LINT_TAG 24F4A6426FB1585ADB287C822190E16AC6DAC2AC8A6F12A7D2DC13FD21806093
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeCorrectCdRelDTO;

/**
 *
 * @author lgh
 */
public class CaTypeCorrectCdRelUpdateSaveRequestDTO extends BaseRequestDTO {

    private CaTypeCorrectCdRelDTO caTypeCorrectCdRelRecord;
    private boolean isNew;

    public CaTypeCorrectCdRelDTO getCaTypeCorrectCdRelRecord() {
        return caTypeCorrectCdRelRecord;
    }

    public void setCaTypeCorrectCdRelRecord(CaTypeCorrectCdRelDTO caTypeCorrectCdRelRecord) {
        this.caTypeCorrectCdRelRecord = caTypeCorrectCdRelRecord;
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
        return "CaTypeCorrectCdRelUpdateSaveRequestDTO{" + "caTypeCorrectCdRelRecord=" + caTypeCorrectCdRelRecord + ", isNew=" + isNew + '}';
    }
    
}
