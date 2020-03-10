// LINT_TAG C04C18819E6F38E0BF70BE2F1A392CEE06EB9F95FC71700DE3663C3C165D9388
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
