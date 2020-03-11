// LINT_TAG BE4E8DA9475A2D1D9E112A2B49C3403FA4A6F312FE1D12227E39B718BE0BD6C0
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
