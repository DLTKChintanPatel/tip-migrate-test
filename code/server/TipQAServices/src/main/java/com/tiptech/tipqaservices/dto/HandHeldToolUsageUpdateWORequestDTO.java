/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class HandHeldToolUsageUpdateWORequestDTO {
    private String workOrder;
    private String operation;
    private Long stepOrder;
    private Long stepOrderSub;
    private String businessUnit;
    private String whoModified;
    private String loginId;
    private String requestingEmployee;
    private List<String> toolNumbers;

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getOperation() {
        return operation;
    }

    public void setOperation(String operation) {
        this.operation = operation;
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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getRequestingEmployee() {
        return requestingEmployee;
    }

    public void setRequestingEmployee(String requestingEmployee) {
        this.requestingEmployee = requestingEmployee;
    }

    public List<String> getToolNumbers() {
        return toolNumbers;
    }

    public void setToolNumbers(List<String> toolNumbers) {
        this.toolNumbers = toolNumbers;
    }

    @Override
    public String toString() {
        return "HandHeldToolUsageUpdateWORequestDTO{" + "workOrder=" + workOrder + ", operation=" + operation + ", stepOrder=" + stepOrder + ", stepOrderSub=" + stepOrderSub + ", businessUnit=" + businessUnit + ", whoModified=" + whoModified + ", loginId=" + loginId + ", requestingEmployee=" + requestingEmployee + ", toolNumbers=" + toolNumbers + '}';
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Hand Held Tool Usage Work Order request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

}
