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
public class HandHeldToolUsageUpdateIPRequestDTO {
    private String workOrder;
    private String operation;
    private long stepOrder;
    private long stepOrderSub;
    private String businessUnit;
    private String whoModified;
    private String loginId;
    private String requestingEmployee;
    private List<String> toolNumbers;
    private Long moduleSn;
    private List<String> critCodeList;
    private List<String> critTypeList;
    private List<Long> critSnList;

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

    public Long getModuleSn() {
        return moduleSn;
    }

    public void setModuleSn(Long moduleSn) {
        this.moduleSn = moduleSn;
    }

    public List<String> getCritCodeList() {
        return critCodeList;
    }

    public void setCritCodeList(List<String> critCodeList) {
        this.critCodeList = critCodeList;
    }

    public List<String> getCritTypeList() {
        return critTypeList;
    }

    public void setCritTypeList(List<String> critTypeList) {
        this.critTypeList = critTypeList;
    }

    public List<Long> getCritSnList() {
        return critSnList;
    }

    public void setCritSnList(List<Long> critSnList) {
        this.critSnList = critSnList;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Hand Held Tool Usage Update IP request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
    
}
