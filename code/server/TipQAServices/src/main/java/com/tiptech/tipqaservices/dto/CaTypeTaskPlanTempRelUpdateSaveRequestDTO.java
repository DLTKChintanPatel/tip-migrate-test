// LINT_TAG 54E917654F238786D917EA2A8A7137BBEDE68C151DD80C95CD06EED185C47289
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeTaskPlanTempRelDTO;

/**
 *
 * @author lgh
 */
public class CaTypeTaskPlanTempRelUpdateSaveRequestDTO extends BaseRequestDTO {

    private CaTypeTaskPlanTempRelDTO caTypeTaskPlanTempRelRecord;
    private boolean isNew;

    public CaTypeTaskPlanTempRelDTO getCaTypeTaskPlanTempRelRecord() {
        return caTypeTaskPlanTempRelRecord;
    }

    public void setCaTypeTaskPlanTempRelRecord(CaTypeTaskPlanTempRelDTO caTypeTaskPlanTempRelRecord) {
        this.caTypeTaskPlanTempRelRecord = caTypeTaskPlanTempRelRecord;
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
        return "CaTypeTaskPlanTempRelUpdateSaveRequestDTO{" + "caTypeTaskPlanTempRelRecord=" + caTypeTaskPlanTempRelRecord + ", isNew=" + isNew + '}';
    }
    
}
