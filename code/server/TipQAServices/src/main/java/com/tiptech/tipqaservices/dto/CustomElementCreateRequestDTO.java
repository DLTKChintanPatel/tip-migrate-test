// LINT_TAG 15BF864E6DE6FFBFE372590DEDCA838477A1CED17FCE41823F5DDD30D3DFFFE7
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
    private String assetNumber;
    private String assetFamily;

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

    public String getAssetNumber() {
        return assetNumber;
    }

    public void setAssetNumber(String assetNumber) {
        this.assetNumber = assetNumber;
    }

    public String getAssetFamily() {
        return assetFamily;
    }

    public void setAssetFamily(String assetFamily) {
        this.assetFamily = assetFamily;
    }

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
