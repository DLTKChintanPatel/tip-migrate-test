package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.io.Serializable;

/**
 *
 * @author rjw  12/2/15 : Created for Portal System use
 */
public class UserChangePasswordRequestDTO extends BaseDTO implements Serializable {
    private String loginId;
    private String password;
    private String newpassword;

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
    
    public String getNewpassword() {
        return newpassword;
    }

    public void setNewpassword(String newpassword) {
        this.newpassword = newpassword;
    }    
}

