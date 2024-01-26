// LINT_TAG 50E548C21C1F2D0C61771D7822C53C103C80ACA6EF9FC66E04D10356376CA7F6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;


/**
 *
 * @author Dhaivat
 */
public class GWorkOrderStepRoutingDTO {
    private String workOrder;
    private long stepOrder;
    private long stepOrderSub;
    private String useAsDevhistRec;
    private String operationStatus;
    private String altOpeartion;
    private String lotCode;
    private String operationCode;

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getUseAsDevhistRec() {
        return useAsDevhistRec;
    }

    public void setUseAsDevhistRec(String useAsDevhistRec) {
        this.useAsDevhistRec = useAsDevhistRec;
    }

    public String getOperationStatus() {
        return operationStatus;
    }

    public void setOperationStatus(String operationStatus) {
        this.operationStatus = operationStatus;
    }

    public String getAltOpeartion() {
        return altOpeartion;
    }

    public void setAltOpeartion(String altOpeartion) {
        this.altOpeartion = altOpeartion;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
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

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }
    
}
