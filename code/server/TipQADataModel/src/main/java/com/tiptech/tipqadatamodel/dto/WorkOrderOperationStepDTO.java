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

    public WorkOrderOperationStepDTO () {
    }

    public String getOperationCode () {
        return operationCode;
    }

    public void setOperationCode ( String operationCode ) {
        this.operationCode = operationCode;
    }

    public Long getStepOrder () {
        return stepOrder;
    }

    public void setStepOrder ( Long stepOrder ) {
        this.stepOrder = stepOrder;
    }

    public Long getStepOrderSub () {
        return stepOrderSub;
    }

    public void setStepOrderSub ( Long stepOrderSub ) {
        this.stepOrderSub = stepOrderSub;
    }

}
