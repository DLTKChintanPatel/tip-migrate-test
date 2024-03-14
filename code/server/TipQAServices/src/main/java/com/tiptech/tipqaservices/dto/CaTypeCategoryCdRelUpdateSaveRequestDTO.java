// LINT_TAG 344DEB170C7CDA482785AFF0C40A0B283A1F46C6DB21144DCE179633CAFD9E5E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeCategoryCdRelDTO;

/**
 *
 * @author lgh
 */
public class CaTypeCategoryCdRelUpdateSaveRequestDTO extends BaseRequestDTO {

    private CaTypeCategoryCdRelDTO caTypeCategoryCdRelRecord;
    private boolean isNew;

    public CaTypeCategoryCdRelDTO getCaTypeCategoryCdRelRecord() {
        return caTypeCategoryCdRelRecord;
    }

    public void setCaTypeCategoryCdRelRecord(CaTypeCategoryCdRelDTO caTypeCategoryCdRelRecord) {
        this.caTypeCategoryCdRelRecord = caTypeCategoryCdRelRecord;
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
        return "CaTypeCategoryCdRelUpdateSaveRequestDTO{" + "caTypeCategoryCdRelRecord=" + caTypeCategoryCdRelRecord + ", isNew=" + isNew + '}';
    }
    
}
