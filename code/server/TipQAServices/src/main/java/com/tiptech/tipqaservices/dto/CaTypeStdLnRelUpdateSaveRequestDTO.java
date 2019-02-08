// LINT_TAG 913306C92D376E2DF95D644D0DCC2D9EAE57879BD92B69E726E737EBBE4D9EF6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeStdLnRelDTO;

/**
 *
 * @author lgh
 */
public class CaTypeStdLnRelUpdateSaveRequestDTO extends BaseRequestDTO {

    private CaTypeStdLnRelDTO caTypeStdLnRelRecord;
    private boolean isNew;

    public CaTypeStdLnRelDTO getCaTypeStdLnRelRecord() {
        return caTypeStdLnRelRecord;
    }

    public void setCaTypeStdLnRelRecord(CaTypeStdLnRelDTO caTypeStdLnRelRecord) {
        this.caTypeStdLnRelRecord = caTypeStdLnRelRecord;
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
        return "CaTypeStdLnRelUpdateSaveRequestDTO{" + "caTypeStdLnRelRecord=" + caTypeStdLnRelRecord + ", isNew=" + isNew + '}';
    }
    
}
