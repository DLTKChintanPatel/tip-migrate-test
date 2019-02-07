// LINT_TAG 9064F301BEF1BBE4719441B36F0ADAFBD5F529710A49E0E2EE5442A4F7F9E32C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaLetterDTO;

/**
 *
 * @author lgh
 */
public class CaLetterUpdateSaveRequestDTO extends BaseRequestDTO {

    private CaLetterDTO caLetterRecord;
    private boolean isNew;

    public CaLetterDTO getCaLetterRecord() {
        return caLetterRecord;
    }

    public void setCaLetterRecord(CaLetterDTO caLetterRecord) {
        this.caLetterRecord = caLetterRecord;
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
        return "CaLetterUpdateSaveRequestDTO{" + "caLetterRecord=" + caLetterRecord + ", isNew=" + isNew + '}';
    }
    
}
