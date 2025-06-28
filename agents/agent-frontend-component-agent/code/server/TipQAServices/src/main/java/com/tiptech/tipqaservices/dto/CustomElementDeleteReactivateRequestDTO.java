// LINT_TAG 835203F867E7178CA199810D9FF5DE824656FC03EE874045378F87C420C838D9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;


public class CustomElementDeleteReactivateRequestDTO {
    
    private long GUiElementsPk;
    private String loginId;
    private String businessUnit;
//    private long moduleFk;
//    private long moduleRev;
//    private String moduleName;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public long getGUiElementsPk() {
        return GUiElementsPk;
    }

    public void setGUiElementsPk(long GUiElementsPk) {
        this.GUiElementsPk = GUiElementsPk;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

//    public long getModuleFk() {
//        return moduleFk;
//    }
//
//    public void setModuleFk(long moduleFk) {
//        this.moduleFk = moduleFk;
//    }
//
//    public long getModuleRev() {
//        return moduleRev;
//    }
//
//    public void setModuleRev(long moduleRev) {
//        this.moduleRev = moduleRev;
//    }
//
//    public String getModuleName() {
//        return moduleName;
//    }
//
//    public void setModuleName(String moduleName) {
//        this.moduleName = moduleName;
//    }
    
    public boolean validate() throws Exception {
        boolean result;
//        if (this.getGUiElementsPk() == 0 || this.getModuleFk() == 0 || this.getModuleRev() == 0 || StringHelper.isNullorEmpty(this.getModuleName())) {
        if (this.getGUiElementsPk() == 0 || StringHelper.isNullorEmpty(getBusinessUnit())) {
            String message = "Custom Element delete request expects a value for the following : \nReceived the values :\nGUiElementsPk : " + getGUiElementsPk()
//                    +"\nmoduleFk : " + getModuleFk()
//                    +"\nmoduleRev : "+getModuleRev()
//                    +"\nmoduleName : "+getModuleName()
                      +"\nbusinessUnit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        return result;
    }

}
