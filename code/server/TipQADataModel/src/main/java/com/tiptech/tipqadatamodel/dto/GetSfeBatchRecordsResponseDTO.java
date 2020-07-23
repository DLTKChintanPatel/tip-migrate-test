// LINT_TAG 95D8C47DBDB4C1EC6E923BCB237A19AD87E9701A5C71AE3AF134E1D45FB39755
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
