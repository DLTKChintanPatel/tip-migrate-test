// LINT_TAG 396A27C34859B6A967C16E7F671B2A36F663148E2B00F5E47C04D906F918C422
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.OpCritRequiredTools;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class WorkOrderOperationsListResponseDTO extends BaseDTO{
    private List<WorkOrderOperationsResponseDTO> workOrderOperationsList;
    private List<SFEToolUsageDTO> sfeToolUsage;
    private List<OpCritRequiredTools> requiredToolsList;
    private List<WorkOrderOperationStepModifiedResponseDTO> operationListModifiedNotApproved;

    public WorkOrderOperationsListResponseDTO() {
    }

    public List<SFEToolUsageDTO> getSfeToolUsage() {
        return sfeToolUsage;
    }

    public List<OpCritRequiredTools> getRequiredToolsList() {
        return requiredToolsList;
    }

    public void setSfeToolUsage(List<SFEToolUsageDTO> sfeToolUsage) {
        this.sfeToolUsage = sfeToolUsage;
    }

    public void setRequiredToolsList(List<OpCritRequiredTools> requiredToolsList) {
        this.requiredToolsList = requiredToolsList;
    }
    

    public List<WorkOrderOperationsResponseDTO> getWorkOrderOperationsList() {
        return workOrderOperationsList;
    }

    public void setWorkOrderOperationsList(List<WorkOrderOperationsResponseDTO> workOrderOperationsList) {
        this.workOrderOperationsList = workOrderOperationsList;
    }

    public List<WorkOrderOperationStepModifiedResponseDTO> getOperationListModifiedNotApproved() {
        return operationListModifiedNotApproved;
    }

    public void setOperationListModifiedNotApproved(List<WorkOrderOperationStepModifiedResponseDTO> operationListModifiedNotApproved) {
        this.operationListModifiedNotApproved = operationListModifiedNotApproved;
    }
    
}
