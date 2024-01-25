// LINT_TAG DD1B8F351D2A3BF8A484536D8D9407B83F925F6F8D0241F493CB08B9747B7BD1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class CustomElementGetByPkDTO {
    
    private long GUiElementsPk;

    public long getGUiElementsPk() {
        return GUiElementsPk;
    }

    public void setGUiElementsPk(long GUiElementsPk) {
        this.GUiElementsPk = GUiElementsPk;
    }

    public boolean validate() throws Exception {
        boolean result;
        if (this.getGUiElementsPk() == 0) {
            String message = "Custom Element get request expects a value for the following : \nReceived the values : "
                    +"\nGUiElementsPk : "+getGUiElementsPk();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        return result;
    }
}
