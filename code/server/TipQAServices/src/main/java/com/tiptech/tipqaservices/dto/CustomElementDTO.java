// LINT_TAG 8F57F6B2458668110032C344E5BE3EF64349C0398E3E4DCB73375E60243DC1BD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class CustomElementDTO {
    
    private long elementId;
    private long GUiElementsPk;
    private String label;
    private String elementType;
    private String attributes;
    private String isRequired;
    private String mruCapable;
    private String groupName;
    private long GUiCustomRecordsFk;

    public long getElementId() {
        return elementId;
    }

    public void setElementId(long elementId) {
        this.elementId = elementId;
    }

    public long getGUiElementsPk() {
        return GUiElementsPk;
    }

    public void setGUiElementsPk(long GUiElementsPk) {
        this.GUiElementsPk = GUiElementsPk;
    }

    public String getLabel() {
        return label;
    }

    public void setLabel(String label) {
        this.label = label;
    }

    public String getElementType() {
        return elementType;
    }

    public void setElementType(String elementType) {
        this.elementType = elementType;
    }

    public String getAttributes() {
        return attributes;
    }

    public void setAttributes(String attributes) {
        this.attributes = attributes;
    }

    public String getIsRequired() {
        return isRequired;
    }

    public void setIsRequired(String isRequired) {
        this.isRequired = isRequired;
    }

    public String getMruCapable() {
        return mruCapable;
    }

    public void setMruCapable(String mruCapable) {
        this.mruCapable = mruCapable;
    }

    public String getGroupName() {
        return groupName;
    }

    public void setGroupName(String groupName) {
        this.groupName = groupName;
    }

    public long getGUiCustomRecordsFk() {
        return GUiCustomRecordsFk;
    }

    public void setGUiCustomRecordsFk(long GUiCustomRecordsFk) {
        this.GUiCustomRecordsFk = GUiCustomRecordsFk;
    }
    
}
