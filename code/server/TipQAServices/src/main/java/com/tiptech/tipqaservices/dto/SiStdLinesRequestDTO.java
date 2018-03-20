/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Anand
 */
public class SiStdLinesRequestDTO {
    private String businessUnit;
    private String appliesToRiCriteria;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAppliesToRiCriteria() {
        return appliesToRiCriteria;
    }

    public void setAppliesToRiCriteria(String appliesToRiCriteria) {
        this.appliesToRiCriteria = appliesToRiCriteria;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "SI Std Lines request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

}
