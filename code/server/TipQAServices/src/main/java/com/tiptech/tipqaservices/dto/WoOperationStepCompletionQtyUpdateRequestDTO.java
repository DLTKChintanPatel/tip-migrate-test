// LINT_TAG 6C1723D7EC915ABD26317ED3ACA74DC121435F404319A8B2C4F352371532AD73
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ImMaterialAllocation;
import com.tiptech.tipqadatamodel.domain.SnCustomData;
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
    private List<SnCustomData> customElementsData;
    private long routeRev;
    private long planNumber;
    private long planRevision;
    private String batchNumber;
    private List<ImMaterialAllocation> allocationToCure;
    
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

    public List<SnCustomData> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<SnCustomData> customElementsData) {
        this.customElementsData = customElementsData;
    }

    public long getPlanNumber() {
        return planNumber;
    }

    public long getPlanRevision() {
        return planRevision;
    }

    public void setPlanNumber(long planNumber) {
        this.planNumber = planNumber;
    }

    public void setPlanRevision(long planRevision) {
        this.planRevision = planRevision;
    }
    
    public String getBatchNumber() {
        return batchNumber;
    }

    public void setBatchNumber(String batchNumber) {
        this.batchNumber = batchNumber;
    }

    public long getRouteRev() {
        return routeRev;
    }

    public void setRouteRev(long routeRev) {
        this.routeRev = routeRev;
    }

    public List<ImMaterialAllocation> getAllocationToCure() {
        return allocationToCure;
    }

    public void setAllocationToCure(List<ImMaterialAllocation> allocationToCure) {
        this.allocationToCure = allocationToCure;
    }
}
