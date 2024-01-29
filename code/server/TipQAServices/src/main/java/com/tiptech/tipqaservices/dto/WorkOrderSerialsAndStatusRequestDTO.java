/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

public class WorkOrderSerialsAndStatusRequestDTO {
    private String workOrder;
    private String partNum;
    private String businessUnit;
    private String masterBusinessUnit;
    
    public String getBusinessUnit() {
        return businessUnit;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public String getPartNum() {
        return partNum;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }
    
    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public void setPartNum(String partNum) {
        this.partNum = partNum;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getWorkOrder() == null) {
            String message = "Work Order Serial and Status request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nWork Order : " + getWorkOrder();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
    
}
