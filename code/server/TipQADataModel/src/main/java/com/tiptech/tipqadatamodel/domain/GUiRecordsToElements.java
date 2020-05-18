// LINT_TAG AB2D9087FD4FE6771AE006F74056B3F5A863305D0E0BE382C1882C0CE83A39BE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.util.StringHelper;


public class GUiRecordsToElements extends DomainBase {
    
    private long GUiCustomRecordsPk;
    private long GUiElementsPk;
    private String isRequired;
    private String screenName;
    private Long gUiElementsRevision;
    private String elementSpecInputType;
    private String elementSpecInputValue;
    
    public GUiRecordsToElements() {
    }

    public GUiRecordsToElements(long GUiCustomRecordsPk, long GUiElementsPk, String isRequired, String screenName) {
        this.GUiCustomRecordsPk = GUiCustomRecordsPk;
        this.GUiElementsPk = GUiElementsPk;
        this.isRequired = StringHelper.isNullorEmpty(isRequired) ? "F" : isRequired;
        this.screenName = screenName;
    }
    
    public GUiRecordsToElements(long GUiCustomRecordsPk, long GUiElementsPk, String isRequired, String screenName, Long gUiElementsRevision) {
        this.GUiCustomRecordsPk = GUiCustomRecordsPk;
        this.GUiElementsPk = GUiElementsPk;
        this.isRequired = StringHelper.isNullorEmpty(isRequired) ? "F" : isRequired;
        this.screenName = screenName;
        this.gUiElementsRevision = gUiElementsRevision;
    }

    public GUiRecordsToElements(long GUiCustomRecordsPk, long GUiElementsPk, String isRequired, String screenName, Long gUiElementsRevision,
                                String elementSpecInputType, String elementSpecInputValue) {
        this.GUiCustomRecordsPk = GUiCustomRecordsPk;
        this.GUiElementsPk = GUiElementsPk;
        this.isRequired = StringHelper.isNullorEmpty(isRequired) ? "F" : isRequired;
        this.screenName = screenName;
        this.gUiElementsRevision = gUiElementsRevision;
        this.elementSpecInputType = elementSpecInputType;
        this.elementSpecInputValue = elementSpecInputValue;
    }

    public long getGUiCustomRecordsPk() {
        return GUiCustomRecordsPk;
    }

    public void setGUiCustomRecordsPk(long GUiCustomRecordsPk) {
        this.GUiCustomRecordsPk = GUiCustomRecordsPk;
    }

    public long getGUiElementsPk() {
        return GUiElementsPk;
    }

    public void setGUiElementsPk(long GUiElementsPk) {
        this.GUiElementsPk = GUiElementsPk;
    }

    public String getIsRequired() {
        return isRequired;
    }

    public void setIsRequired(String isRequired) {
        this.isRequired = isRequired;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

    public Long getgUiElementsRevision() {
        return gUiElementsRevision;
    }

    public void setgUiElementsRevision(Long gUiElementsRevision) {
        this.gUiElementsRevision = gUiElementsRevision;
    }

    public String getElementSpecInputType() {
        return elementSpecInputType;
    }

    public void setElementSpecInputType(String elementSpecInputType) {
        this.elementSpecInputType = elementSpecInputType;
    }

    public String getElementSpecInputValue() {
        return elementSpecInputValue;
    }

    public void setElementSpecInputValue(String elementSpecInputValue) {
        this.elementSpecInputValue = elementSpecInputValue;
    }

    @Override
    public String toString() {
        return "GUiRecordsToElements{" + "GUiCustomRecordsPk=" + GUiCustomRecordsPk + ", GUiElementsPk=" + GUiElementsPk + ", isRequired=" + isRequired + ", screenName=" + screenName +
                 ", ElementSpecInputType =" + elementSpecInputType + ", ElementSpecInputValue =" + elementSpecInputValue + '}';
    }
    

}
