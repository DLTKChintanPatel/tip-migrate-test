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
public class HandHeldUpdateLocationAndCheckOutRequestDTO {
    private String loginId;
    private String locationCode;
    private List<String> toolNumbers;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public List<String> getToolNumbers() {
        return toolNumbers;
    }

    public void setToolNumbers(List<String> toolNumbers) {
        this.toolNumbers = toolNumbers;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getLoginId() == null) {
            String message = "Hand Held Update Location and Check Out request expects a value for the following : \nReceived the values :\nLogin ID : " + getLoginId();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

}
