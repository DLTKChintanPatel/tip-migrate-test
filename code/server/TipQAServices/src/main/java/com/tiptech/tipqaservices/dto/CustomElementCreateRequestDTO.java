// LINT_TAG 855919F9AD5077B06854A6164F16C8508AA26FB4F7AF5937D312A73D719155A9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;

public class CustomElementCreateRequestDTO extends CustomElementDTO{
    
//    private long moduleFk;
//    private long moduleRev;
    private String loginId;
//    private String moduleName;
    private boolean nonUpdateRevision;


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

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public boolean isNonUpdateRevision() {
        return nonUpdateRevision;
    }

    public void setNonUpdateRevision(boolean nonUpdateRevision) {
        this.nonUpdateRevision = nonUpdateRevision;
    }

//    public String getModuleName() {
//        return moduleName;
//    }
//
//    public void setModuleName(String moduleName) {
//        this.moduleName = moduleName;
//    }
    
//    public boolean validate() throws Exception {
//        boolean result;
//        if (this.getModuleFk() == 0 || this.getModuleRev() == 0 || StringHelper.isNullorEmpty(this.getModuleName())) {
//            String message = "Custom Element delete request expects a value for the following : \nReceived the values :\nmoduleFk : " + getModuleFk()
//                    +"\nmoduleRev : "+getModuleRev()
//                    +"\nmoduleName : "+getModuleName();
//            throw new IllegalArgumentException(message);
//        } 
//        result = true;
//        return result;
//    }
    
    public boolean validate() throws Exception {
        boolean result;
        if (StringHelper.isNullorEmpty(this.getBusinessUnit()) || StringHelper.isNullorEmpty(this.getLabel()) || StringHelper.isNullorEmpty(this.getElementType())) {
            String message = "Custom Element create request expects a value for the following : \nReceived the values :"
                    +"\nbusinessUnit : "+getBusinessUnit()
                    +"\nlabel : "+getLabel()
                    +"\nelementType : "+getElementType();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        return result;
    }

}
