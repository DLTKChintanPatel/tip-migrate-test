/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author aef
 */
public class SnOperationsDTO {
    private String operationCode;
    private long stepOrder;
    private long stepOrderSub;
        
    private boolean isNeedsOpControlInsp;
    private boolean isNeedsOpControlMfg;
    private String opControlInspection;
    private String opControlManufacturing;
    private String opControlOsp;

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

    public boolean isIsNeedsOpControlInsp() {
        return isNeedsOpControlInsp;
    }

    public void setIsNeedsOpControlInsp(boolean isNeedsOpControlInsp) {
        this.isNeedsOpControlInsp = isNeedsOpControlInsp;
    }

    public boolean isIsNeedsOpControlMfg() {
        return isNeedsOpControlMfg;
    }

    public void setIsNeedsOpControlMfg(boolean isNeedsOpControlMfg) {
        this.isNeedsOpControlMfg = isNeedsOpControlMfg;
    }

    public String getOpControlInspection() {
        return opControlInspection;
    }

    public void setOpControlInspection(String opControlInspection) {
        this.opControlInspection = opControlInspection;
    }

    public String getOpControlManufacturing() {
        return opControlManufacturing;
    }

    public void setOpControlManufacturing(String opControlManufacturing) {
        this.opControlManufacturing = opControlManufacturing;
    }

    public String getOpControlOsp() {
        return opControlOsp;
    }

    public void setOpControlOsp(String opControlOsp) {
        this.opControlOsp = opControlOsp;
    }

    
    
    public boolean equalsWithoutOpControl(SnOperationsDTO other){
        return this.operationCode.compareTo(other.getOperationCode()) == 0
                && this.stepOrder == other.getStepOrder()
                && this.stepOrderSub == other.getStepOrderSub();
    }

}
