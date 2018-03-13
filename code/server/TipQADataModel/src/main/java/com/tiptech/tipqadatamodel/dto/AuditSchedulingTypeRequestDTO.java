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
public class AuditSchedulingTypeRequestDTO {
    
    private String businessUnit;
    private String loginID;

    public String getLoginID() {
        return loginID;
    }

    public void setLoginID(String loginID) {
        this.loginID = loginID;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
       
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getLoginID() == null) {
            String message = "Audit Scheduling Type request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit() 
                    + ":\nLogin ID : " + getLoginID();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
    
}
