// LINT_TAG 6A2BA77C2ACAD2D1101EFE7ED238860FC2F644BED611E22E14B57A72F35458C7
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
    
}
