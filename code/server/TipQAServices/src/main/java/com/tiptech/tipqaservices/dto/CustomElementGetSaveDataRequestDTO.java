// LINT_TAG 296C0EFC8D1B22FD2360BE161874C0DDE2F2353DEFBB6F496767DB0C0E295E3E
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
    private long snTransHistSn;
    private String businessUnit;
    private String screenName;

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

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

    public long getSnTransHistSn() {
        return snTransHistSn;
    }

    public void setSnTransHistSn(long snTransHistSn) {
        this.snTransHistSn = snTransHistSn;
    }
    
    public boolean validate() throws Exception {
        boolean result;
        if ((this.getModuleSn() == 0 && this.getSnTransHistSn() == 0) && StringHelper.isNullorEmpty(businessUnit)) {
            String message = "Custom Element save data request expects a value for the following : \nReceived the values :"
                    +"\nbusinessUnit : " + this.getBusinessUnit()
                    +"\nmoduleSn : " + this.getModuleSn()+" or\nsnTransHistSn : " + this.getSnTransHistSn();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        return result;
    }

}
