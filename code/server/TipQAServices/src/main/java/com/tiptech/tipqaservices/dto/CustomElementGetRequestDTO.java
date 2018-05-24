// LINT_TAG 3A74A5A991D03D5FBD2829E254D4E9757315BD03E78CACA922E4AC5E19BEBC10
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class CustomElementGetRequestDTO {
    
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
            String message = "Custom Element get request expects a value for the following : \nReceived the values :\nmoduleFk : " + getModuleFk()
                    +"\nmoduleRev : "+getModuleRev();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        return result;
    }
    
}
