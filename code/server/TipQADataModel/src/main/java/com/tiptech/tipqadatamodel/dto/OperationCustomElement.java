// LINT_TAG 5DC6C91BF3C66B0C9B6830571EA44E467800A0911498CE32EE38A3B7443B1299
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;


public class OperationCustomElement {
    
    private String elementId;
    private String elementValue;
    private long timeControlElementId;

    public String getElementId() {
        return elementId;
    }

    public void setElementId(String elementId) {
        this.elementId = elementId;
    }

    public String getElementValue() {
        return elementValue;
    }

    public void setElementValue(String elementValue) {
        this.elementValue = elementValue;
    }

    public long getTimeControlElementId() {
        return timeControlElementId;
    }

    public void setTimeControlElementId(long timeControlElementId) {
        this.timeControlElementId = timeControlElementId;
    }
    
}
