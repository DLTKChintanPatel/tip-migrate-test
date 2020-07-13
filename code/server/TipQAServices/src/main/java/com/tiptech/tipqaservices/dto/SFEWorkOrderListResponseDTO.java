// LINT_TAG FFA50C80B8DC9065CA8AFAE2394132BAD3F13E2CBBD791F6DEFC516773060600
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SFEWorkOrderDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationStepBatchDTO;

import java.util.List;
import java.util.Map;

/**
 *
 * @author Paul
 */
public class SFEWorkOrderListResponseDTO extends BaseDTO {

    private List<SFEWorkOrderDTO> list;
    private Map<String, CustomDataFieldDTO> customDataFields;
    private List<WorkOrderOperationStepBatchDTO> workOrderBatchs;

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
    
}
