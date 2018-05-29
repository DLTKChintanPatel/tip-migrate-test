/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class CustomElementDataDTO {
    
    private String elementValue;
    private long GUiElementsFk;

    public String getElementValue() {
        return elementValue;
    }

    public void setElementValue(String elementValue) {
        this.elementValue = elementValue;
    }

    public long getGUiElementsFk() {
        return GUiElementsFk;
    }

    public void setGUiElementsFk(long GUiElementsFk) {
        this.GUiElementsFk = GUiElementsFk;
    }
    
    
}
