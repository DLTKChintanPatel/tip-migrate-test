// LINT_TAG 835DB2886BDA388CE54D5CEB3200EF78EBCFE2D70205B43B1170336418863FFC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmResult;
import com.tiptech.tipqadatamodel.domain.CalineD;
import com.tiptech.tipqadatamodel.dto.CaCreateOrUpdateRequestDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class CreateLinkedCAFromAMRequestDTO {
    private CaCreateOrUpdateRequestDTO caRecordDataInfo;
    private List<CalineD> calineList;
    private List<AmResult> amResultList;
//    private long typeRev;
//    private String caType;
//    private String supplierNumber;

    public CaCreateOrUpdateRequestDTO getCaRecordDataInfo() {
        return caRecordDataInfo;
    }

    public void setCaRecordDataInfo(CaCreateOrUpdateRequestDTO caRecordDataInfo) {
        this.caRecordDataInfo = caRecordDataInfo;
    }

    public List<CalineD> getCalineList() {
        return calineList;
    }

    public void setCalineList(List<CalineD> calineList) {
        this.calineList = calineList;
    }

    public List<AmResult> getAmResultList() {
        return amResultList;
    }

    public void setAmResultList(List<AmResult> amResultList) {
        this.amResultList = amResultList;
    }
     
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getAmResultList() == null) {
            String message = "Create Linked CA From AM request expects a value for the following : \nReceived the values :\nAM Result List : " + getAmResultList();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    @Override
    public String toString() {
        return "CreateLinkedCAFromAMRequestDTO{" + "caRecordDataInfo=" + caRecordDataInfo + ", calineList=" + calineList + ", amResultList=" + amResultList + '}';
    }
    
}
