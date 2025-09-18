// LINT_TAG 83B3A992ECB294F2EFEFE5635DF7FC6FD98F7BCF381307E55A5F449A2225215B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Dhaivat
 */
public class GetLanguagePreferanceRequestDTO {
    
    private String loginId;
    private boolean authenticated;

    public GetLanguagePreferanceRequestDTO() {
    }

    public GetLanguagePreferanceRequestDTO(String loginId, boolean authenticated) {
        this.loginId = loginId;
        this.authenticated = authenticated;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public boolean isAuthenticated() {
        return authenticated;
    }

    public void setAuthenticated(boolean authenticated) {
        this.authenticated = authenticated;
    }

    @Override
    public String toString(){
        StringBuilder strBu = new StringBuilder(100)
                .append("Class : ")
                .append(getClass().getCanonicalName())
                .append("/n loginId : ")
                .append(this.loginId);

            return strBu.toString(); 
    }
    
    public boolean validate() throws Exception {
        boolean result = true; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (isAuthenticated() &&  getLoginId() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nLogin ID : " + getLoginId();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

}
