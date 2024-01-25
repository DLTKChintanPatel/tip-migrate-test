/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Paul
 */
public class UserModuleSkillsRequestDTO {
    
    private String module;
    
    public UserModuleSkillsRequestDTO() {
    }

    public String getModule() {
        return module;
    }

    public void setModule(String module) {
        this.module = module;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getModule() == null) {
            String message = "User Module Skills request expects a value for the following : \nReceived the values :\nModule : " + getModule();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
    
}
