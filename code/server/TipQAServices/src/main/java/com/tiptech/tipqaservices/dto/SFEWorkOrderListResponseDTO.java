// LINT_TAG DB87F84E931AEFBA67516918EF227491A64A72498F11E015ABBECA962C4CF2E9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CustomDataFieldDTO;
import com.tiptech.tipqadatamodel.dto.SfeMaterialAllocationDTO;
import com.tiptech.tipqadatamodel.dto.SFEWorkOrderDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationStepBatchDTO;

import java.util.List;
import java.util.Map;

/**
 *
 * @author Paul
 */
public class SFEWorkOrderListResponseDTO extends BaseDTO {


    private long totalCount;
    private List<SFEWorkOrderDTO> list;
    private Map<String, CustomDataFieldDTO> customDataFields;
    private List<WorkOrderOperationStepBatchDTO> workOrderBatchs;
    private List<SfeMaterialAllocationDTO> sfeMaterialAllocationList;

    public List<WorkOrderOperationStepBatchDTO> getWorkOrderBatchs() {
        return workOrderBatchs;
    }

    public void setWorkOrderBatchs(List<WorkOrderOperationStepBatchDTO> workOrderBatchs) {
        this.workOrderBatchs = workOrderBatchs;
    }


    public SFEWorkOrderListResponseDTO () {
    }

    public List<SFEWorkOrderDTO> getList () {
        return list;
    }

    public void setList ( List<SFEWorkOrderDTO> list ) {
        this.list = list;
    }

    public Map<String, CustomDataFieldDTO> getCustomDataFields() {
        return customDataFields;
    }

    public void setCustomDataFields(Map<String, CustomDataFieldDTO> customDataFields) {
        this.customDataFields = customDataFields;
    }

    public List<SfeMaterialAllocationDTO> getSfeMaterialAllocationList() {
        return this.sfeMaterialAllocationList;
    }

    public void setSfeMaterialAllocationList(List<SfeMaterialAllocationDTO> allocationList) {
        this.sfeMaterialAllocationList = allocationList;
    }

    public long getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(long totalCount) {
        this.totalCount = totalCount;
    }
}
