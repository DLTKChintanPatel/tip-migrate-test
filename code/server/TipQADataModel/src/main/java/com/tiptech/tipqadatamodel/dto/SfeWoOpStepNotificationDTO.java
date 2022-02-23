// LINT_TAG 383C47788A8A712B32C67F00446B932651CF32A9CC0838DAF3E742B52796ABF5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;


/**
 *
 * @author Enosis
 */
public class SfeWoOpStepNotificationDTO extends BaseRequestDTO{
    private String workOrder;
    private String operationCode;
    private long stepOrder;
    private long stepOrderSub;
    private String workCenter;
    private String operationStatus;
    private String partNumber;
    private String approvalGroup;
    private long actionItemNumber;
    private String summaryText;
    private String actionItemText;
    private String actionItemNumberListString;

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getOperationStatus() {
        return operationStatus;
    }

    public void setOperationStatus(String operationStatus) {
        this.operationStatus = operationStatus;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getApprovalGroup() {
        return approvalGroup;
    }

    public void setApprovalGroup(String approvalGroup) {
        this.approvalGroup = approvalGroup;
    }

    public long getActionItemNumber() {
        return actionItemNumber;
    }

    public void setActionItemNumber(long actionItemNumber) {
        this.actionItemNumber = actionItemNumber;
    }

    public String getSummaryText() {
        return summaryText;
    }

    public void setSummaryText(String summaryText) {
        this.summaryText = summaryText;
    }

    public String getActionItemText() {
        return actionItemText;
    }

    public void setActionItemText(String actionItemText) {
        this.actionItemText = actionItemText;
    }

    public String getActionItemNumberListString() {
        return actionItemNumberListString;
    }

    public void setActionItemNumberListString(String actionItemNumberListString) {
        this.actionItemNumberListString = actionItemNumberListString;
    }
}
