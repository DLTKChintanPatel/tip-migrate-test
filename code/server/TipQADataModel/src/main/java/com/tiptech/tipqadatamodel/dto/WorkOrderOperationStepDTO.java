// LINT_TAG 3CC7BA8004B73BA1BF373BA179AA1F692B544692D2E2A6C64AEF90490E5077A8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Paul
 */
public class WorkOrderOperationStepDTO {

    private String operationCode;
    private Long stepOrder;
    private Long stepOrderSub;
    private String operationStatus;
    private String preventIfPriorIncomplete;
    private String launchExternalType;

    public WorkOrderOperationStepDTO() {
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public String getOperationStatus() {
        return operationStatus;
    }

    public void setOperationStatus(String operationStatus) {
        this.operationStatus = operationStatus;
    }

    public String getPreventIfPriorIncomplete() {
        return preventIfPriorIncomplete;
    }

    public void setPreventIfPriorIncomplete(String preventIfPriorIncomplete) {
        this.preventIfPriorIncomplete = preventIfPriorIncomplete;
    }

    public String getLaunchExternalType() {
        return launchExternalType;
    }

    public void setLaunchExternalType(String launchExternalType) {
        this.launchExternalType = launchExternalType;
    }

}
