/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rs
 */
public class SFEClockOnValidationsRequestDTO extends BaseRequestDTO{
    private List<String> serialNumbers;
    private String workOrder;
    private String partNumber;
    private String operation;
    private Long stepOrder;
    private Long subStepOrder;
    private String nextOperation;
    private Long nextStepOrder;
    private Long nextStepOrderSub;

    public SFEClockOnValidationsRequestDTO() {}
    
    @Override
    public boolean validate() throws Exception {
        boolean result; 
        if (this.getBusinessUnit() == null && this.getWorkOrder() == null && this.getSerialNumbers() == null) {
            String message = "Request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    public List<String> getSerialNumbers () {
        return serialNumbers;
    }

    public void setSerialNumbers ( List<String> serialNumbers ) {
        this.serialNumbers = serialNumbers;
    }

    public String getWorkOrder () {
        return workOrder;
    }

    public void setWorkOrder ( String workOrder ) {
        this.workOrder = workOrder;
    }

    public String getPartNumber () {
        return partNumber;
    }

    public void setPartNumber ( String partNumber ) {
        this.partNumber = partNumber;
    }

    public String getOperation () {
        return operation;
    }

    public void setOperation ( String operation ) {
        this.operation = operation;
    }

    public Long getStepOrder () {
        return stepOrder;
    }

    public void setStepOrder ( Long stepOrder ) {
        this.stepOrder = stepOrder;
    }

    public Long getSubStepOrder () {
        return subStepOrder;
    }

    public void setSubStepOrder ( Long subStepOrder ) {
        this.subStepOrder = subStepOrder;
    }

    public String getNextOperation () {
        return nextOperation;
    }

    public void setNextOperation ( String nextOperation ) {
        this.nextOperation = nextOperation;
    }

    public Long getNextStepOrder () {
        return nextStepOrder;
    }

    public void setNextStepOrder ( Long nextStepOrder ) {
        this.nextStepOrder = nextStepOrder;
    }

    public Long getNextStepOrderSub () {
        return nextStepOrderSub;
    }

    public void setNextStepOrderSub ( Long nextStepOrderSub ) {
        this.nextStepOrderSub = nextStepOrderSub;
    }
}
