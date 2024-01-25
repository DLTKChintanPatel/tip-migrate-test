// LINT_TAG 846BAAA2BCDE3BCE9EA82D209353E711AF194DB7E4FA2AA9C7714B87C70FB0E7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class CustomElementGetRequestDTO {
    
    private long moduleFk;
    private long moduleRev;
    private long moduleSn;
    private String businessUnit;
    private String moduleName;
    private String screenName;

    public CustomElementGetRequestDTO() {
    }

    public CustomElementGetRequestDTO(long moduleFk, long moduleRev, String moduleName, String screenName, long moduleSn, String businessUnit) {
        this.moduleFk = moduleFk;
        this.moduleRev = moduleRev;
        this.moduleName = moduleName;
        this.screenName = screenName;
        this.moduleSn = moduleSn;
        this.businessUnit = businessUnit;
    }

    public CustomElementGetRequestDTO(long moduleFk, long moduleRev, String businessUnit, String moduleName, String screenName) {
        this.moduleFk = moduleFk;
        this.moduleRev = moduleRev;
        this.businessUnit = businessUnit;
        this.moduleName = moduleName;
        this.screenName = screenName;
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

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

    public long getModuleSn() {
        return moduleSn;
    }

    public void setModuleSn(long moduleSn) {
        this.moduleSn = moduleSn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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
