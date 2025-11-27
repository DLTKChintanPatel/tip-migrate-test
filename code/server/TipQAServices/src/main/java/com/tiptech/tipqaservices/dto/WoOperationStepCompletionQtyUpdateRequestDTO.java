// LINT_TAG 4BCFA2F7159E45DD3646AFEF8D64AED5F451F51CB44EDBAF51F920D6E7A59884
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
    private long auditTrailRevision;
    private long planNumber;
    private long planRevision;
    private String batchNumber;
    private List<ImMaterialAllocation> allocationToCure;
    private boolean forceClose;
    private String groupNumber;
    private long completionQty;
    private long scrapQty;
    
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

    public long getAuditTrailRevision() {
        return auditTrailRevision;
    }

    public void setAuditTrailRevision(long auditTrailRevision) {
        this.auditTrailRevision = auditTrailRevision;
    }

    public List<ImMaterialAllocation> getAllocationToCure() {
        return allocationToCure;
    }

    public void setAllocationToCure(List<ImMaterialAllocation> allocationToCure) {
        this.allocationToCure = allocationToCure;
    }

    public boolean isForceClose() {
        return forceClose;
    }

    public void setForceClose(boolean forceClose) {
        this.forceClose = forceClose;
    }

    public String getGroupNumber() {
        return groupNumber;
    }

    public void setGroupNumber(String groupNumber) {
        this.groupNumber = groupNumber;
    }
    
    public long getCompletionQty() {
        return completionQty;
    }

    public void setCompletionQty(long completionQty) {
        this.completionQty = completionQty;
    }

    public long getScrapQty() {
        return scrapQty;
    }

    public void setScrapQty(long scrapQty) {
        this.scrapQty = scrapQty;
    }

    @Override
    public String toString() {
        return "WoOperationStepCompletionQtyUpdateRequestDTO{" +
                "currentWoOperationStep=" + currentWoOperationStep +
                ", nextWoOperationStep=" + nextWoOperationStep +
                ", workOrderOperationStep=" + workOrderOperationStep +
                ", serializedWorkOrder=" + serializedWorkOrder +
                ", serialNumbers=" + serialNumbers +
                ", customElementsData=" + customElementsData +
                ", auditTrailRevision=" + auditTrailRevision +
                ", planNumber=" + planNumber +
                ", planRevision=" + planRevision +
                ", batchNumber='" + batchNumber + '\'' +
                ", allocationToCure=" + allocationToCure +
                ", forceClose=" + forceClose +
                ", groupNumber='" + groupNumber + '\'' +
                ", completionQty ='" + completionQty + '\'' +
                ", scrapQty ='" + scrapQty + '\'' +
                '}';
    }
}
