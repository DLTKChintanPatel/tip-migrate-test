// LINT_TAG CE89A99808BCE10AD41D55ED2A99873D43F370E2F4AB8AF267C709B39DE7E467
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class CustomElementGetRequestDTO {
    
    private long moduleFk;
    private long moduleRev;
    private String moduleName;

    public CustomElementGetRequestDTO() {
    }

    public CustomElementGetRequestDTO(long moduleFk, long moduleRev, String moduleName) {
        this.moduleFk = moduleFk;
        this.moduleRev = moduleRev;
        this.moduleName = moduleName;
    }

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

    public String getModuleName() {
        return moduleName;
    }

    public void setModuleName(String moduleName) {
        this.moduleName = moduleName;
    }
    
    public boolean validate() throws Exception {
        boolean result;
        if (this.getModuleFk() == 0 || this.getModuleRev() == 0) {
            String message = "Custom Element get request expects a value for the following : \nReceived the values :\nmoduleFk : " + getModuleFk()
                    +"\nmoduleRev : "+getModuleRev()
                    +"\nmoduleName : "+getModuleName();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        return result;
    }
    
}
