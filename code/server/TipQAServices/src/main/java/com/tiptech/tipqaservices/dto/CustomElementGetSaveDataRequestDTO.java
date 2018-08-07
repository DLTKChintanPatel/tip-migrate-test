// LINT_TAG 4119FBCA69AA453507E3B0A4C04DABDA41AECBCC0B8A0F9DD2D34C04D9DDC790
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import java.util.List;


public class CustomElementGetSaveDataRequestDTO {

    private List<Long> elementId;
    private long moduleSn;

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
    
    public boolean validate() throws Exception {
        boolean result;
        if (this.getModuleSn() == 0) {
            String message = "Custom Element save data request expects a value for the following : \nReceived the values :"
                    +"\nmoduleSn : " + this.getModuleSn();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        return result;
    }

}
