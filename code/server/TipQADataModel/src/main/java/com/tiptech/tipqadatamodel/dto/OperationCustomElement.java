// LINT_TAG CCD7E3829C61E6A8EE05E350434AEF9DDCA7820E641E7C991620F6346462AC1D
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
