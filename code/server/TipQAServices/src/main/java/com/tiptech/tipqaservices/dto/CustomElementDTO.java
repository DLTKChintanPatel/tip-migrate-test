// LINT_TAG A9443635DA06D947935DFF41E7538530318EA25DE031FF407CBF9A9A94239DC9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

public class CustomElementDTO extends BaseDTO{
    
    private long elementId;
    private long GUiElementsPk;
    private String label;
    private String elementType;
    private String attributes;
    private String mruCapable;
    private String isRequired;
    private String screenName;
    private String groupName; 
    private String whoModified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private long revision;
    private String businessUnit;
    private String appliesToOperation;
    private String appliesToNc;
    private String appliesToRi;
    private String appliesToIp;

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

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getIsRequired() {
        return isRequired;
    }

    public void setIsRequired(String isRequired) {
        this.isRequired = isRequired;
    }

    public String getAppliesToOperation() {
        return appliesToOperation;
    }

    public void setAppliesToOperation(String appliesToOperation) {
        this.appliesToOperation = appliesToOperation;
    }

    public String getAppliesToNc() {
        return appliesToNc;
    }

    public void setAppliesToNc(String appliesToNc) {
        this.appliesToNc = appliesToNc;
    }

    public String getAppliesToRi() {
        return appliesToRi;
    }

    public void setAppliesToRi(String appliesToRi) {
        this.appliesToRi = appliesToRi;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

    public String getAppliesToIp() {
        return appliesToIp;
    }

    public void setAppliesToIp(String appliesToIp) {
        this.appliesToIp = appliesToIp;
    } 

    @Override
    public String toString() {
        return "CustomElementDTO{" + "elementId=" + elementId + ", GUiElementsPk=" + GUiElementsPk + ", label=" + label + ", elementType=" + elementType + ", attributes=" + attributes + ", mruCapable=" + mruCapable + ", isRequired=" + isRequired + ", screenName=" + screenName + ", groupName=" + groupName + ", whoModified=" + whoModified + ", dateModified=" + dateModified + ", revision=" + revision + ", businessUnit=" + businessUnit + ", appliesToOperation=" + appliesToOperation + ", appliesToNc=" + appliesToNc + ", appliesToRi=" + appliesToRi + ", appliesToIp=" + appliesToIp + '}';
    }
    
    
    
}
