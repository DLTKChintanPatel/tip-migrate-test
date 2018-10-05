// LINT_TAG 1F7E35D31173660DE328D724129AA2452FB9AE92AD2D6CA053C100D6DFE4CF6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;


public class CustomElementGetSaveDataRequestDTO {

    private List<Long> elementId;
    private long moduleSn;
    private String businessUnit;

    public List<Long> getElementId() {
        return elementId;
    }

    public void setElementId(List<Long> elementId) {
        this.elementId = elementId;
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
        if (this.getModuleSn() == 0 && StringHelper.isNullorEmpty(businessUnit)) {
            String message = "Custom Element save data request expects a value for the following : \nReceived the values :"
                    +"\nmoduleSn : " + this.getModuleSn()
                    +"\nbusinessUnit : " + this.getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        return result;
    }

}
