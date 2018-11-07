// LINT_TAG A48C2EC37C44AAA6B4000DADC1B4AE11DE804C01EE04C41BC90765157832594F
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
    private String confirmpassword;

    public String getConfirmpassword() {
        return confirmpassword;
    }

    public void setConfirmpassword(String confirmpassword) {
        this.confirmpassword = confirmpassword;
    }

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


    @Override
    public String toString(){
        StringBuilder strBu = new StringBuilder(100)
                .append("Class : ")
                .append(getClass().getCanonicalName())
                .append("/n loginId : ")
                .append(this.loginId)
                .append("/n password : ")
                .append(this.password)
                .append("/n newpassword : ")
                .append(this.newpassword)
                .append("/n confirmpassword : ")
                .append(this.confirmpassword);
                
            return strBu.toString(); 
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getLoginId() == null) {
            String message = "User Change Password request expects a value for the following : \nReceived the values :\nLogin ID : " + getLoginId();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}

