// LINT_TAG 3C016C0ADC2EC138B2E14BE19063862C85CA444358B4CAB03EC1D5D9996489CE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeDefectLocRelDTO;

/**
 *
 * @author lgh
 */
public class CaTypeDefectLocRelUpdateSaveRequestDTO extends BaseRequestDTO {

    private CaTypeDefectLocRelDTO caTypeDefectLocRelRecord;
    private boolean isNew;

    public CaTypeDefectLocRelDTO getCaTypeDefectLocRelRecord() {
        return caTypeDefectLocRelRecord;
    }

    public void setCaTypeDefectLocRelRecord(CaTypeDefectLocRelDTO caTypeDefectLocRelRecord) {
        this.caTypeDefectLocRelRecord = caTypeDefectLocRelRecord;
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
        return "CaTypeDefectLocRelUpdateSaveRequestDTO{" + "caTypeDefectLocRelRecord=" + caTypeDefectLocRelRecord + ", isNew=" + isNew + '}';
    }
    
}
