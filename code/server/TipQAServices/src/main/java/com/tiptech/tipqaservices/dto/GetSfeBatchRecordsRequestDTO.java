// LINT_TAG 71A65A2C690750DA7D3B30A4B6317A6F4CAC7AD9AB4526679B5CD571E427C09
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class GetSfeBatchRecordsRequestDTO extends BaseRequestDTO {
    private long snsn;
    private String businessUnit;
    private boolean workOrderSerializable;

    public boolean isWorkOrderSerializable() {
        return workOrderSerializable;
    }

    public void setWorkOrderSerializable(boolean workOrderSerializable) {
        this.workOrderSerializable = workOrderSerializable;
    }

    public long getSnsn() {
        return snsn;
    }

    public void setSnsn(long snsn) {
        this.snsn = snsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
