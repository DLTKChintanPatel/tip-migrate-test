// LINT_TAG E686E9C9D3473615FA6823A7ED56C6A845B0BF75AF4F33ABA281017406487C4B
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
    private String groupNumber;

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


    public String getGroupNumber() {
        return groupNumber;
    }

    public void setGroupNumber(String groupNumber) {
        this.groupNumber = groupNumber;
    }

}
