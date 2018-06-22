/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Dhaivat
 */
public class CorrectiveActionVerifyRequestDTO extends BaseRequestDTO {
    
    private String caNumber;
    private String ncTypeToLimitTo;
    
    public CorrectiveActionVerifyRequestDTO() {}

    public String getCaNumber() {
        return caNumber;
    }

    public void setCaNumber(String caNumber) {
        this.caNumber = caNumber;
    }
    
    public String getNcTypeToLimitTo() {
        return ncTypeToLimitTo;
    }
    
    public void setNcTypeToLimitTo(String ncTypeToLimitTo) {
        this.ncTypeToLimitTo = ncTypeToLimitTo;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getCaNumber() == null) {
            String message = "Find Corrective Action request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit() + "\nCA Number : " + getCaNumber();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

}
