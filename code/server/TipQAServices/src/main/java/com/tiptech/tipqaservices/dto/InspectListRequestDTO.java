/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Paul
 */
public class InspectListRequestDTO {

    private String workOrder;
    private String operation;
    private Long stepOrder;
    private Long stepOrderSub;

    public InspectListRequestDTO () {
    }

    public String getWorkOrder () {
        return workOrder;
    }

    public void setWorkOrder ( String workOrder ) {
        this.workOrder = workOrder;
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

    public Long getStepOrderSub () {
        return stepOrderSub;
    }

    public void setStepOrderSub ( Long stepOrderSub ) {
        this.stepOrderSub = stepOrderSub;
    }

    public boolean validate () throws Exception {
        boolean result = false;
        if ( ( workOrder == null ) || ( operation == null ) ) {
            String message = "IP_INSPECT_REQUIRE";
            throw new IllegalArgumentException( message );
        }
        result = true;

        return result;
    }
}
