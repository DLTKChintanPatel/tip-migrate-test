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
public class setDefaultBURequestDTO {
    private String loginId;
    private String defaultBU;
    
    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }
   

    public String getDefaultBU() {
        return defaultBU;
    }

    public void setDefaultBU(String defaultBU) {
        this.defaultBU = defaultBU;
    }
    
    
    @Override
    public String toString(){
        StringBuilder strBu = new StringBuilder(100)
                .append("Class : ")
                .append(getClass().getCanonicalName())
                .append("/n loginId : ")
                .append(this.loginId)
                .append("/n defaultBU : ")
                .append(this.defaultBU);
        
            return strBu.toString(); 
    }
}
