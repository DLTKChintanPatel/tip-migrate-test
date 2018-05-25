// LINT_TAG F0612E30C39D3A1D1EC2847E9930C5F5D058A7CCD7AA814301FE28D4BD0C7A0E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class CustomElementDeleteRequestDTO {
    
    private long GUiElementsPk;
    private String loginId;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public long getGUiElementsPk() {
        return GUiElementsPk;
    }

    public void setGUiElementsPk(long GUiElementsPk) {
        this.GUiElementsPk = GUiElementsPk;
    }
    
    public boolean validate() throws Exception {
        boolean result;
        if (this.getGUiElementsPk() == 0) {
            String message = "Custom Element delete request expects a value for the following : \nReceived the values :\nGUiElementsPk : " + getGUiElementsPk();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        return result;
    }

}
