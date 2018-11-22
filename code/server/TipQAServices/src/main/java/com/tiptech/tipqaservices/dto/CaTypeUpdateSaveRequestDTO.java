// LINT_TAG 31D348E856C19E90279D636DA3EA667E3026637ED65BB3CD2F1DA188EF02C470
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author lgh
 */
public class CaTypeUpdateSaveRequestDTO extends BaseRequestDTO {

    private CaType caTypeRecord;
    private boolean isNew;

    public CaType getCaTypeRecord() {
        return caTypeRecord;
    }

    public void setCaTypeRecord(CaType caTypeRecord) {
        this.caTypeRecord = caTypeRecord;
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
}
