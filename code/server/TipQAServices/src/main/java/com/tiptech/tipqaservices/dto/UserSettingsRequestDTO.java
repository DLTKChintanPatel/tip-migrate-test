package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Anand
 */
public class UserSettingsRequestDTO {
    private String loginId;
    private String lData;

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
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getLoginId() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nLogin ID : " + getLoginId();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    @Override
    public String toString() {
        return "UserSettingsRequestDTO{" + "loginId=" + loginId + ", lData=" + lData + '}';
    }
    

}
