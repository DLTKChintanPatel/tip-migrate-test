// LINT_TAG A58B727CC677E58BC31143C413800A60B97F9BAA57BD70362141E658F787CFC2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeProcessCdRelDTO;

/**
 *
 * @author lgh
 */
public class CaTypeProcessCdRelUpdateSaveRequestDTO extends BaseRequestDTO {

    private CaTypeProcessCdRelDTO caTypeProcessCdRelRecord;
    private boolean isNew;

    public CaTypeProcessCdRelDTO getCaTypeProcessCdRelRecord() {
        return caTypeProcessCdRelRecord;
    }

    public void setCaTypeProcessCdRelRecord(CaTypeProcessCdRelDTO caTypeProcessCdRelRecord) {
        this.caTypeProcessCdRelRecord = caTypeProcessCdRelRecord;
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
        return "CaTypeProcessCdRelUpdateSaveRequestDTO{" + "caTypeProcessCdRelRecord=" + caTypeProcessCdRelRecord + ", isNew=" + isNew + '}';
    }
    
}
