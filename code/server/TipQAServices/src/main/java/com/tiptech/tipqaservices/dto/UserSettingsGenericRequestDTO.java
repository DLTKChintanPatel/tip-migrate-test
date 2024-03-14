// LINT_TAG 589B4AB50FD4EA34DEE2F700161E89F640C940C32D4BBAC53A8C30FCA874CA8E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class UserSettingsGenericRequestDTO {
    
    private String loginId;
    private String lData;
    private String settingType;
    private String genericName;
    private String specificName;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getlData() {
        return lData;
    }

    public void setlData(String lData) {
        this.lData = lData;
    }

    public String getSettingType() {
        return settingType;
    }

    public void setSettingType(String settingType) {
        this.settingType = settingType;
    }

    public String getGenericName() {
        return genericName;
    }

    public void setGenericName(String genericName) {
        this.genericName = genericName;
    }

    public String getSpecificName() {
        return specificName;
    }

    public void setSpecificName(String specificName) {
        this.specificName = specificName;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getLoginId()== null) {
            String message = "User Settings request expects a value for the following : \nReceived the values :"
                        +"\nLogin Id : " + this.getLoginId()
                        +"\nsettingType : " + this.getSettingType()
                        +"\ngenericName : " + this.getGenericName()
                        +"\nsettingType : " + this.getSettingType();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
