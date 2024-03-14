// LINT_TAG 8EA4D20C51406EC69E0F7418678B7BE0763CEE373933A7FC919CBF5DA6F42B99
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeApprGroupRelDTO;

/**
 *
 * @author lgh
 */
public class CaTypeApprGroupRelUpdateSaveRequestDTO extends BaseRequestDTO {

    private CaTypeApprGroupRelDTO caTypeApprGroupRelRecord;
    private boolean isNew;

    public CaTypeApprGroupRelDTO getCaTypeApprGroupRelRecord() {
        return caTypeApprGroupRelRecord;
    }

    public void setCaTypeApprGroupRelRecord(CaTypeApprGroupRelDTO caTypeApprGroupRelRecord) {
        this.caTypeApprGroupRelRecord = caTypeApprGroupRelRecord;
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
        return "CaTypeApprGroupRelUpdateSaveRequestDTO{" + "caTypeApprGroupRelRecord=" + caTypeApprGroupRelRecord + ", isNew=" + isNew + '}';
    }
    
}
