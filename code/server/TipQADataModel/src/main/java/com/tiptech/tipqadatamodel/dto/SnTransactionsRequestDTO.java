/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class SnTransactionsRequestDTO extends BaseRequestDTO{
    
    private String partNumber;
    private long stepOrder;
    private long subStepOrder;
    private String workOrder;

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public long getSubStepOrder() {
        return subStepOrder;
    }

    public void setSubStepOrder(long subStepOrder) {
        this.subStepOrder = subStepOrder;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }
    
    
}
