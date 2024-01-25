// LINT_TAG A8ECA54318AF894B5E76428EC0EBAB69A5EF6B0F842C78B09D574967FC8DA4A2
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
    private String rStatus;

    public CustomElementGetSaveDataRequestDTO() {
    }

    public CustomElementGetSaveDataRequestDTO(List<Long> elementId, long moduleSn, String businessUnit) {
        this.elementId = elementId;
        this.moduleSn = moduleSn;
        this.businessUnit = businessUnit;
    }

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

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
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
