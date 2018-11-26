// LINT_TAG 3D172FF67FBB9F893E7A77C72015B90FDCCA07870DF87FE96ED3396F68EB1CDF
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
