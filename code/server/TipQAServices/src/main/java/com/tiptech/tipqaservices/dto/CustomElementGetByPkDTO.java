// LINT_TAG F5EA99AA136494E39C23E367B4882B4CF4ED387B28D2F069ED143A705A6B2295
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
