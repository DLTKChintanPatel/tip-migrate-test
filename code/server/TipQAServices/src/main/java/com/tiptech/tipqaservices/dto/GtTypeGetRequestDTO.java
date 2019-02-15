// LINT_TAG D1009D479FA2E35C6FE2618EB8DA2D8F6714A760060CBF0DFF2ED22787FAA0D6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class GtTypeGetRequestDTO {
    
    private String gtType;
    private String businessUnit;

    public String getGtType() {
        return gtType;
    }

    public void setGtType(String gtType) {
        this.gtType = gtType;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getGtType() == null) {
            String message = "Request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit() +
                    "\nGtType : " + getGtType();
            throw new IllegalArgumentException(message);
        }
        result = true;
        return result;
    }

}
