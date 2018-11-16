// LINT_TAG BE1C28A654EF46FF056D4D7C9DA39F1E6DC6E88372703318F26F83F92ED84D2C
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
public class CaTypeUpdateSaveRequestDTO extends BaseRequestDTO {

    private CaTypeDTO caTypeRecord;
    private boolean isNew;

    public CaTypeDTO getCaTypeRecord() {
        return caTypeRecord;
    }

    public void setCaTypeRecord(CaTypeDTO caTypeRecord) {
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
