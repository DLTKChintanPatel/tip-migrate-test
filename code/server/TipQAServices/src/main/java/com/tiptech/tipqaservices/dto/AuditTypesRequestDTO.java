// LINT_TAG D8418752C36AEF18788000E68A4BD38F4A2052602C0149E5C05D4EDE575A2C58
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class AuditTypesRequestDTO {
    
    String businessUnit;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {//if (this.getBusinessUnit() == null) {
            String message = "Audit Types request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    @Override
    public String toString() {
        return "AuditTypesRequestDTO{" + "businessUnit=" + businessUnit + '}';
    }
    
    
    
}
