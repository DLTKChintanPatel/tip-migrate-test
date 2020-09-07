// LINT_TAG AF1C52B4537E3E4B5ACC7934DB5B002D9E64BDE124EAD2F97C509031244DBF60
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SfeWorkOrderGroups;

import java.util.List;


public class GetSfeBatchRecordsResponseDTO extends BaseDTO {
    private List<SfeBatchRecordsDTO> batchRecods;
    private boolean workOrderSerializable;
    private SfeWorkOrderGroups updatedGroup;

    public boolean isWorkOrderSerializable() {
        return workOrderSerializable;
    }

    public void setWorkOrderSerializable(boolean workOrderSerializable) {
        this.workOrderSerializable = workOrderSerializable;
    }

    public List<SfeBatchRecordsDTO> getBatchRecods() {
        return batchRecods;
    }

    public void setBatchRecods(List<SfeBatchRecordsDTO> batchRecods) {
        this.batchRecods = batchRecods;
    }


    public SfeWorkOrderGroups getUpdatedGroup() {
        return updatedGroup;
    }

    public void setUpdatedGroup(SfeWorkOrderGroups updatedGroup) {
        this.updatedGroup = updatedGroup;
    }
}
