// LINT_TAG 27DB93422839A900DBB3EFEA2E83A4BEFDAA89A55047FD1F63C3B2EDE26F8E04
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;


public class AuditTrailRequestDTO {
    
    public String businessUnit;
    public String moduleParam;
    public String moduleName;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getModuleParam() {
        return moduleParam;
    }

    public void setModuleParam(String moduleParam) {
        this.moduleParam = moduleParam;
    }

    public String getModuleName() {
        return moduleName;
    }

    public void setModuleName(String moduleName) {
        this.moduleName = moduleName;
    }
    
     public boolean validate() throws Exception {
        boolean result;
        if (StringHelper.isNullorEmpty(this.getBusinessUnit()) || StringHelper.isNullorEmpty(this.getModuleParam())) {
            String message = "CA request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    +"\n Module Sn : "+ String.valueOf(getModuleParam());
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

}
