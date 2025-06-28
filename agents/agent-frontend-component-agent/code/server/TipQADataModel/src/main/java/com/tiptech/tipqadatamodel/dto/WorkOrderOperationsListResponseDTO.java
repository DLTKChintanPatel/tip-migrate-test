// LINT_TAG DD38FF11708FF11521421EB40D781EDD7D73D3BB47D412223E9DDB23627F06B3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ActionItem;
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
    private List<WorkOrderOperationStepModifiedResponseDTO> stepsThatAreChangedInApprovedChangeEvent;
    private List<ActionItem> actionItemList;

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

    public List<WorkOrderOperationStepModifiedResponseDTO> getStepsThatAreChangedInApprovedChangeEvent() {
        return stepsThatAreChangedInApprovedChangeEvent;
    }

    public void setStepsThatAreChangedInApprovedChangeEvent(List<WorkOrderOperationStepModifiedResponseDTO> stepsThatAreChangedInApprovedChangeEvent) {
        this.stepsThatAreChangedInApprovedChangeEvent = stepsThatAreChangedInApprovedChangeEvent;
    }

    public List<ActionItem> getActionItemList() {
        return actionItemList;
    }

    public void setActionItemList(List<ActionItem> actionItemList) {
        this.actionItemList = actionItemList;
    }
}
