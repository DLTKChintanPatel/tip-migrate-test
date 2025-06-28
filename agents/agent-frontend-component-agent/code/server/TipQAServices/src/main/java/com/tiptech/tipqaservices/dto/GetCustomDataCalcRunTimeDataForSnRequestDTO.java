// LINT_TAG 23070789AC1C376BADA2E292E4725CC99367B69284C614FAA55A913BA44D97C3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class GetCustomDataCalcRunTimeDataForSnRequestDTO extends BaseRequestDTO {
    private long snsn;
    private long elementId; 
    private long snTransHistSnsn;
    private String batchNumber;

    public GetCustomDataCalcRunTimeDataForSnRequestDTO() {
    }

    public GetCustomDataCalcRunTimeDataForSnRequestDTO(long snsn, long elementId, String batchNumber, String businessUnit) {
        this.snsn = snsn;
        this.elementId = elementId;
        this.batchNumber = batchNumber;
        this.setBusinessUnit(businessUnit);
    }

    public long getSnsn() {
        return snsn;
    }

    public void setSnsn(long snsn) {
        this.snsn = snsn;
    }

    public long getElementId() {
        return elementId;
    }

    public void setElementId(long elementId) {
        this.elementId = elementId;
    }

    public long getSnTransHistSnsn() {
        return snTransHistSnsn;
    }

    public void setSnTransHistSnsn(long snTransHistSnsn) {
        this.snTransHistSnsn = snTransHistSnsn;
    }
    
    public String getBatchNumber() {
        return batchNumber;
    }

    public void setBatchNumber(String batchNumber) {
        this.batchNumber = batchNumber;
    }

}
