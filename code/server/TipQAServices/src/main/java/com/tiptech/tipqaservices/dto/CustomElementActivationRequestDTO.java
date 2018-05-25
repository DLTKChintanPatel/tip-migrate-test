/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class CustomElementActivationRequestDTO {
    
    private long moduleFk;
    private long moduleRev;

    public long getModuleFk() {
        return moduleFk;
    }

    public void setModuleFk(long moduleFk) {
        this.moduleFk = moduleFk;
    }

    public long getModuleRev() {
        return moduleRev;
    }

    public void setModuleRev(long moduleRev) {
        this.moduleRev = moduleRev;
    }
    
    public boolean validate() throws Exception {
        boolean result;
        if (this.getModuleFk() == 0 || this.getModuleRev() == 0) {
            String message = "Custom Element Activation Status request expects a value for the following : \nReceived the values :\nmoduleFk : " + getModuleFk()
                    +"\nmoduleRev : "+getModuleRev();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        return result;
    }

}
