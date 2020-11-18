// LINT_TAG 7AACD665D922E6385FE4044B7B506F459C7E9F95D23AABF92609E4DE111F5AFC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmResult;
import com.tiptech.tipqadatamodel.dto.CaCreateOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.CalineDDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class CreateLinkedCAFromAMRequestDTO {
    private CaCreateOrUpdateRequestDTO caRecordDataInfo;
    private List<CalineDDTO> calineList;
    private List<AmResult> amResultList;
    private List<CaCustomElementDataDTO> customElementsData;
//    private long typeRev;
//    private String caType;
//    private String supplierNumber;

    public CaCreateOrUpdateRequestDTO getCaRecordDataInfo() {
        return caRecordDataInfo;
    }

    public void setCaRecordDataInfo(CaCreateOrUpdateRequestDTO caRecordDataInfo) {
        this.caRecordDataInfo = caRecordDataInfo;
    }

    public List<CalineDDTO> getCalineList() {
        return calineList;
    }

    public void setCalineList(List<CalineDDTO> calineList) {
        this.calineList = calineList;
    }

    public List<AmResult> getAmResultList() {
        return amResultList;
    }

    public void setAmResultList(List<AmResult> amResultList) {
        this.amResultList = amResultList;
    }

    public List<CaCustomElementDataDTO> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<CaCustomElementDataDTO> customElementsData) {
        this.customElementsData = customElementsData;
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
        return "CreateLinkedCAFromAMRequestDTO{" +
                "caRecordDataInfo=" + caRecordDataInfo +
                ", calineList=" + calineList +
                ", amResultList=" + amResultList +
                ", customElementsData=" + customElementsData +
                '}';
    }

}
