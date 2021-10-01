// LINT_TAG 60B5B0F1DBAD915AB7F54E85BDCC07C76E034DEA133570BE5C6CCB8390EE5183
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

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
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
        /*if (this.getLoginId() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nLogin ID : " + getLoginId();
            throw new IllegalArgumentException(message);
        } 
        result = true;*/
        
        return result;
    }

}
