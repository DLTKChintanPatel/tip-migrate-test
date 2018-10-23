// LINT_TAG A0BAA6D4E071C33A90EB672A8E6C82648E3779771AE61EC4F24077F3013680F0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;


public class ExportLicenseGetRequestDTO {
    
    private long elsn;
    private String businessUnit;

    public long getElsn() {
        return elsn;
    }

    public void setElsn(long elsn) {
        this.elsn = elsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (StringHelper.isNullorEmpty(this.getBusinessUnit())) {
            String message = "Export License get request expects a value for the following : \nReceived the values"
                    + ":\nBusinessUnit : " + getBusinessUnit()
                    + ":\nElsn : " + getElsn();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
