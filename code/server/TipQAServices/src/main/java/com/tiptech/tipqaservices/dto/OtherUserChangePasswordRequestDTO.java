// LINT_TAG 6708E9FE820BA79F3F7F73DD20D8587BAB701169B31AB0CCF77B662F251B772C
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;


public class OtherUserChangePasswordRequestDTO extends UserChangePasswordRequestDTO {
    private String loginIdToChangePassword;
    
    private String chgPwNextLogin;

    public void setLoginIdToChangePassword(String loginIdToChangePassword) {
        this.loginIdToChangePassword = loginIdToChangePassword;
    }

    public void setChgPwNextLogin(String chgPwNextLogin) {
        this.chgPwNextLogin = chgPwNextLogin;
    }

    public String getLoginIdToChangePassword() {
        return loginIdToChangePassword;
    }

    public String getChgPwNextLogin() {
        return chgPwNextLogin;
    }


    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (StringHelper.isNullorEmpty(this.getLoginIdToChangePassword())) {
            String message = "User Change Password request expects a value for the following : \nReceived the values :\nLogin ID To Change Password: " + getLoginIdToChangePassword();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
