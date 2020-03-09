// LINT_TAG 6C3F4674FAFDCEA8D46CBE5142F3B9C7BA9C97D06CA891DCFAABFB483E85A094
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;


public class GetSfeBatchRecordsResponseDTO extends BaseDTO {
    private List<SfeBatchRecordsDTO> batchRecods;
    private boolean workOrderSerializable;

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
}
