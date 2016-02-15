//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.dto;

import java.util.List;

public class NonconformanceListRequestDTO {
    
    private String atRework;
    private String businessUnit;
    private String masterBusinessUnit;
    private String orderNum;
    private String operation;
    private String stepOrder;
    private String subStepOrder;
    private String partNum;
    private List<String> serialsList;

    public String getAtRework() {
        return atRework;        
    }

    public void setAtRework(String atRework) {
        this.atRework = atRework;
    }
    
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }

    public String getOrderNum() {
        return orderNum;
    }

    public void setOrderNum(String orderNum) {
        this.orderNum = orderNum;
    }

    public String getOperation() {
        return operation;
    }

    public void setOperation(String operation) {
        this.operation = operation;
    }

    public String getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(String stepOrder) {
        this.stepOrder = stepOrder;
    }

    public String getSubStepOrder() {
        return subStepOrder;
    }

    public void setSubStepOrder(String subStepOrder) {
        this.subStepOrder = subStepOrder;
    }

    public String getPartNum() {
        return partNum;
    }

    public void setPartNum(String partNum) {
        this.partNum = partNum;
    }

    public List<String> getSerialsList() {
        return serialsList;
    }

    public void setSerialsList(List<String> serialsList) {
        this.serialsList = serialsList;
    }
}
