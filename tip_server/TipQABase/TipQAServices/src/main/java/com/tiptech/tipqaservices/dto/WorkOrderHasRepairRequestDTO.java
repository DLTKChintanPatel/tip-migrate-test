package com.tiptech.tipqaservices.dto;

public class WorkOrderHasRepairRequestDTO {
    
    private String businessUnit;
    private String orderNum;  //workorder

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOrderNum() {
        return orderNum;
    }

    public void setOrderNum(String orderNum) {
        this.orderNum = orderNum;
    }
    
}
