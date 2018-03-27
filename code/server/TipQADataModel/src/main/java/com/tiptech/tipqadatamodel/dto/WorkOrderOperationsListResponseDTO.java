/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class WorkOrderOperationsListResponseDTO extends BaseDTO{
    private List<WorkOrderOperationsResponseDTO> workOrderOperationsList;

    public WorkOrderOperationsListResponseDTO() {
    }
    

    public List<WorkOrderOperationsResponseDTO> getWorkOrderOperationsList() {
        return workOrderOperationsList;
    }

    public void setWorkOrderOperationsList(List<WorkOrderOperationsResponseDTO> workOrderOperationsList) {
        this.workOrderOperationsList = workOrderOperationsList;
    }
    
    
}
