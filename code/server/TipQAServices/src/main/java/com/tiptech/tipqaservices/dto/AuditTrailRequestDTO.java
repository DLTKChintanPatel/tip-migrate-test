/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;


public class AuditTrailRequestDTO {
    
    public String businessUnit;
    public long moduleSn;
    public String moduleName;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getModuleSn() {
        return moduleSn;
    }

    public void setModuleSn(long moduleSn) {
        this.moduleSn = moduleSn;
    }

    public String getModuleName() {
        return moduleName;
    }

    public void setModuleName(String moduleName) {
        this.moduleName = moduleName;
    }
    
     public boolean validate() throws Exception {
        boolean result;
        if (StringHelper.isNullorEmpty(this.getBusinessUnit()) || this.getModuleSn() == 0) {
            String message = "CA request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    +"\n Module Sn : "+ String.valueOf(getModuleSn());
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

}
