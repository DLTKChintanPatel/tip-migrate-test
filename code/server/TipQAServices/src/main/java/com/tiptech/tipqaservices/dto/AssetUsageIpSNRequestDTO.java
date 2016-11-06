/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author mob
 */
public class AssetUsageIpSNRequestDTO extends WorkOrderOperationRequestDTO {
    
    private String operationCode;
    private int stepOrder;
    private int subStepOrder;
    private String inspStatus;

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public int getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(int stepOrder) {
        this.stepOrder = stepOrder;
    }

    public int getSubStepOrder() {
        return subStepOrder;
    }

    public void setSubStepOrder(int subStepOrder) {
        this.subStepOrder = subStepOrder;
    }

    public String getInspStatus() {
        return inspStatus;
    }

    public void setInspStatus(String inspStatus) {
        this.inspStatus = inspStatus;
    }

}
