// LINT_TAG 59A84C55E522E11107A661BB551E205BCABE83F13DB5CA0A5D2CD81E42217299
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.util.StringHelper;


public class GUiRecordsToElements extends DomainBase {

    private GUiRecordsToElementsId gUiRecordsToElementsId;
    private long GUiCustomRecordsPk;
    private long GUiElementsPk;
    private String isRequired;
    private String isLocked;
    private String canFlowOver;
    private String screenName;
    private Long gUiElementsRevision;
    private String canPrint;

    public GUiRecordsToElements() {
        this.gUiRecordsToElementsId = new GUiRecordsToElementsId();
    }

    public GUiRecordsToElements(long GUiCustomRecordsPk, long GUiElementsPk, String isRequired, String isLocked, String canFlowOver, String screenName) {
        this.GUiCustomRecordsPk = GUiCustomRecordsPk;
        this.GUiElementsPk = GUiElementsPk;
        this.isRequired = StringHelper.isNullorEmpty(isRequired) ? "F" : isRequired;
        this.isLocked = StringHelper.isNullorEmpty(isLocked) ? "F" : isLocked;
        this.canFlowOver = StringHelper.isNullorEmpty(canFlowOver) ? "F" : canFlowOver;
        this.screenName = screenName;
    }
    
    public GUiRecordsToElements(long GUiCustomRecordsPk, long GUiElementsPk, String isRequired, String isLocked, String canFlowOver, String screenName, Long gUiElementsRevision) {
        this.GUiCustomRecordsPk = GUiCustomRecordsPk;
        this.GUiElementsPk = GUiElementsPk;
        this.isRequired = StringHelper.isNullorEmpty(isRequired) ? "F" : isRequired;
        this.isLocked = StringHelper.isNullorEmpty(isLocked) ? "F" : isLocked;
        this.canFlowOver = StringHelper.isNullorEmpty(canFlowOver) ? "F" : canFlowOver;
        this.screenName = screenName;
        this.gUiElementsRevision = gUiElementsRevision;
    }

    public long getGUiCustomRecordsPk() {
        return GUiCustomRecordsPk;
    }

    public void setGUiCustomRecordsPk(long GUiCustomRecordsPk) {

        this.GUiCustomRecordsPk = GUiCustomRecordsPk;
        this.gUiRecordsToElementsId.setGUiCustomRecordsPk(GUiCustomRecordsPk);
    }

    public long getGUiElementsPk() {
        return GUiElementsPk;
    }

    public void setGUiElementsPk(long GUiElementsPk) {
        this.GUiElementsPk = GUiElementsPk;
        this.gUiRecordsToElementsId.setGUiElementsPk(GUiElementsPk);
    }

    public String getIsRequired() {
        return isRequired;
    }

    public void setIsRequired(String isRequired) {
        this.isRequired = isRequired;
        this.gUiRecordsToElementsId.setIsRequired(isRequired);
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
        this.gUiRecordsToElementsId.setScreenName(screenName);
    }

    public Long getgUiElementsRevision() {
        return gUiElementsRevision;
    }

    public void setgUiElementsRevision(Long gUiElementsRevision) {
        this.gUiElementsRevision = gUiElementsRevision;
        this.gUiRecordsToElementsId.setgUiElementsRevision(gUiElementsRevision);
    }

    public String getIsLocked() {
        return isLocked;
    }

    public void setIsLocked(String isLocked) {
        this.isLocked = isLocked;
        this.gUiRecordsToElementsId.setIsLocked(isLocked);
    }

    public String getCanFlowOver() {
        return canFlowOver;
    }

    public void setCanFlowOver(String canFlowOver) {
        this.canFlowOver = canFlowOver;
        this.gUiRecordsToElementsId.setCanFlowOver(canFlowOver);
    }

    public String getCanPrint() {
        return canPrint;
    }

    public void setCanPrint(String canPrint) {
        this.canPrint = canPrint;
    }

    @Override
    public String toString() {
        return "GUiRecordsToElements{" + "GUiCustomRecordsPk=" + GUiCustomRecordsPk + ", GUiElementsPk=" + GUiElementsPk + ", isRequired=" + isRequired + ", screenName=" + screenName + '}';
    }

    public GUiRecordsToElementsId getgUiRecordsToElementsId() {
        return gUiRecordsToElementsId;
    }

    public void setgUiRecordsToElementsId(GUiRecordsToElementsId gUiRecordsToElementsId) {
        this.gUiRecordsToElementsId = gUiRecordsToElementsId;
        this.GUiCustomRecordsPk = this.gUiRecordsToElementsId.getGUiCustomRecordsPk();
        this.GUiElementsPk = this.gUiRecordsToElementsId.getGUiElementsPk() ;
        this.isRequired = this.gUiRecordsToElementsId.getIsRequired();
        this.isLocked = this.gUiRecordsToElementsId.getIsLocked();
        this.canFlowOver = this.gUiRecordsToElementsId.getCanFlowOver();
        this.screenName = this.gUiRecordsToElementsId.getScreenName();
        this.gUiElementsRevision = this.gUiRecordsToElementsId.getgUiElementsRevision();
    }
    

}
