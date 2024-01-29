// LINT_TAG 83D4FF5592BBBE03FA9939145768A27AE3A9A76F8605494B6DD1DBBB0306B3D2
package com.tiptech.tipqaservices.dto;


public class ValidatePasswordRequestDTO {
    private String loginId;
    private String password;

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getLoginId() {
        return loginId;
    }

    public String getPassword() {
        return password;
    }
}
