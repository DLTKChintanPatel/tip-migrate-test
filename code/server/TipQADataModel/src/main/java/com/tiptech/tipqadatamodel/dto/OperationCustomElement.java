// LINT_TAG 6CF295D4ABD3E0BEC9DA96A75C45A10155734CEAE3C73CC275E08285DDFAEEBD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;


public class OperationCustomElement {
    
    private String elementId;
    private String elementValue;
    private String elementType;
    private String displayName;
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

    public String getElementType() {
        return elementType;
    }

    public void setElementType(String elementType) {
        this.elementType = elementType;
    }

    public String getDisplayName() {
        return displayName;
    }

    public void setDisplayName(String displayName) {
        this.displayName = displayName;
    }

    @Override
    public String toString() {
        return "OperationCustomElement{" +
                "elementId='" + elementId + '\'' +
                ", elementValue='" + elementValue + '\'' +
                ", elementType='" + elementType + '\'' +
                ", displayName='" + displayName + '\'' +
                ", timeControlElementId=" + timeControlElementId +
                '}';
    }
}
