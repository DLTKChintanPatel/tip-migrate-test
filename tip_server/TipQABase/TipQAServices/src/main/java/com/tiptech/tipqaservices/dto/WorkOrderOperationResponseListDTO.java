/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author mob
 */
public class WorkOrderOperationResponseListDTO extends BaseDTO {
    
    private List<WorkOrderOperationResponseDTO> workOrderOperations;

    public List<WorkOrderOperationResponseDTO> getWorkOrderOperations() {
        return workOrderOperations;
    }

    public void setWorkOrderOperations(List<WorkOrderOperationResponseDTO> workOrderOperations) {
        this.workOrderOperations = workOrderOperations;
    }

}
