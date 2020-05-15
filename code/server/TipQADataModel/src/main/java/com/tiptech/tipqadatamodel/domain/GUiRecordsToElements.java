// LINT_TAG E36497941344C325D1EE417BBC8BDCBE05397568AAAE9BE2BE5FCABB8F755564
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.util.StringHelper;

import javax.persistence.Basic;
import javax.persistence.Column;
import javax.persistence.FetchType;
import javax.persistence.Lob;
import java.sql.Clob;


public class GUiRecordsToElements extends DomainBase {
    
    private long GUiCustomRecordsPk;
    private long GUiElementsPk;
    private String isRequired;
    private String screenName;
    private Long gUiElementsRevision;

    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name="ELEMENT_SPEC_DATA", columnDefinition="CLOB", nullable=true)
    private Clob elementSpecData;
    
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

    public GUiRecordsToElements(long GUiCustomRecordsPk, long GUiElementsPk, String isRequired, String screenName, Long gUiElementsRevision, Clob elementSpecData) {
        this.GUiCustomRecordsPk = GUiCustomRecordsPk;
        this.GUiElementsPk = GUiElementsPk;
        this.isRequired = StringHelper.isNullorEmpty(isRequired) ? "F" : isRequired;
        this.screenName = screenName;
        this.gUiElementsRevision = gUiElementsRevision;
        this.elementSpecData = elementSpecData;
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

    public Clob getElementSpecData() {
        return elementSpecData;
    }

    public void setElementSpecData(Clob elementSpecData) {
        this.elementSpecData = elementSpecData;
    }

    @Override
    public String toString() {
        return "GUiRecordsToElements{" + "GUiCustomRecordsPk=" + GUiCustomRecordsPk + ", GUiElementsPk=" + GUiElementsPk + ", isRequired=" + isRequired + ", screenName=" + screenName + '}';
    }
    

}
