// LINT_TAG D40920B7A1AB2F371845D311835C5A908A39FA87A1610A0C489D46AD2BBA9CBA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import java.util.List;


public class CustomElementGetSaveDataRequestDTO {

    private List<Long> gUiElementsFk;
    private long moduleSn;

    public List<Long> getgUiElementsFk() {
        return gUiElementsFk;
    }

    public void setgUiElementsFk(List<Long> gUiElementsFk) {
        this.gUiElementsFk = gUiElementsFk;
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
