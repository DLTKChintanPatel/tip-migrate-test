package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;

public class OtherUserChangePinRequestDTO extends BaseDTO {

    private String loginId;
    private String password;
    private String newPin;
    private String confirmPin;
    private String loginIdToChangePin;
    private String chgPinNextLogin;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getNewPin() {
        return newPin;
    }

    public void setNewPin(String newPin) {
        this.newPin = newPin;
    }

    public String getConfirmPin() {
        return confirmPin;
    }

    public void setConfirmPin(String confirmPin) {
        this.confirmPin = confirmPin;
    }

    public String getLoginIdToChangePin() {
        return loginIdToChangePin;
    }

    public void setLoginIdToChangePin(String loginIdToChangePin) {
        this.loginIdToChangePin = loginIdToChangePin;
    }

    public String getChgPinNextLogin() {
        return chgPinNextLogin;
    }

    public void setChgPinNextLogin(String chgPinNextLogin) {
        this.chgPinNextLogin = chgPinNextLogin;
    }

    public boolean validate() throws Exception {
        if (StringHelper.isNullorEmpty(this.getLoginIdToChangePin())) {
            String message = "Change PIN request expects a value for loginIdToChangePin. Received: " + getLoginIdToChangePin();
            throw new IllegalArgumentException(message);
        }
        return true;
    }
}
