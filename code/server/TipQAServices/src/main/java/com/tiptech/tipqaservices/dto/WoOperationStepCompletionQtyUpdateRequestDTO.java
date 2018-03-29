/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.UpdateWorkOrderOperationStepsRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationsResponseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class WoOperationStepCompletionQtyUpdateRequestDTO {
    private WorkOrderOperationsResponseDTO currentWoOperationStep;
    private WorkOrderOperationsResponseDTO nextWoOperationStep;
    private UpdateWorkOrderOperationStepsRequestDTO workOrderOperationStep;
    private boolean serializedWorkOrder;
    private List<String> serialNumbers;

    public WoOperationStepCompletionQtyUpdateRequestDTO() {
    }
    
    
    public WorkOrderOperationsResponseDTO getCurrentWoOperationStep() {
        return currentWoOperationStep;
    }

    public void setCurrentWoOperationStep(WorkOrderOperationsResponseDTO currentWoOperationStep) {
        this.currentWoOperationStep = currentWoOperationStep;
    }

    public WorkOrderOperationsResponseDTO getNextWoOperationStep() {
        return nextWoOperationStep;
    }

    public void setNextWoOperationStep(WorkOrderOperationsResponseDTO nextWoOperationStep) {
        this.nextWoOperationStep = nextWoOperationStep;
    }

    public UpdateWorkOrderOperationStepsRequestDTO getWorkOrderOperationStep() {
        return workOrderOperationStep;
    }

    public void setWorkOrderOperationStep(UpdateWorkOrderOperationStepsRequestDTO workOrderOperationStep) {
        this.workOrderOperationStep = workOrderOperationStep;
    }

    public boolean isSerializedWorkOrder() {
        return serializedWorkOrder;
    }

    public void setSerializedWorkOrder(boolean serializedWorkOrder) {
        this.serializedWorkOrder = serializedWorkOrder;
    }


    public List<String> getSerialNumbers() {
        return serialNumbers;
    }

    public void setSerialNumbers(List<String> serialNumbers) {
        this.serialNumbers = serialNumbers;
    }
    
    
    
}
