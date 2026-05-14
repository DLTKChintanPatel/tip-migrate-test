// LINT_TAG 59A84C55E522E11107A661BB551E205BCABE83F13DB5CA0A5D2CD81E42217299
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.util.StringHelper;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "G_UI_RECORDS_TO_ELEMENTS")
public class GUiRecordsToElements extends DomainBase {

    @EmbeddedId
    private GUiRecordsToElementsId gUiRecordsToElementsId;
    @Transient
    private long GUiCustomRecordsPk;
    @Transient
    private long GUiElementsPk;
    @Column(name = "IS_REQUIRED", nullable = false, length = 1)
    private String isRequired;
    @Column(name = "IS_LOCKED", nullable = false, length = 1)
    private String isLocked;
    @Column(name = "CAN_FLOW_OVER", nullable = false, length = 1)
    private String canFlowOver;
    @Transient
    private String screenName;
    @Column(name = "G_UI_ELEMENTS_REVISION")
    private Long gUiElementsRevision;
    @Column(name = "CAN_PRINT", length = 1)
    private String canPrint;
    @Column(name = "SEGMENT_LABEL", length = 40)
    private String segmentLabel;

    public GUiRecordsToElements() {
        this.gUiRecordsToElementsId = new GUiRecordsToElementsId();
    }

    public GUiRecordsToElements(long GUiCustomRecordsPk, long GUiElementsPk, String isRequired, String isLocked, String canFlowOver, String screenName) {
        this.gUiRecordsToElementsId = new GUiRecordsToElementsId(GUiCustomRecordsPk, GUiElementsPk, screenName);
        this.GUiCustomRecordsPk = GUiCustomRecordsPk;
        this.GUiElementsPk = GUiElementsPk;
        this.isRequired = StringHelper.isNullorEmpty(isRequired) ? "F" : isRequired;
        this.isLocked = StringHelper.isNullorEmpty(isLocked) ? "F" : isLocked;
        this.canFlowOver = StringHelper.isNullorEmpty(canFlowOver) ? "F" : canFlowOver;
        this.screenName = screenName;
    }
    
    public GUiRecordsToElements(long GUiCustomRecordsPk, long GUiElementsPk, String isRequired, String isLocked, String canFlowOver, String screenName, Long gUiElementsRevision) {
        this.gUiRecordsToElementsId = new GUiRecordsToElementsId(GUiCustomRecordsPk, GUiElementsPk, screenName);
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
    }

    public String getIsLocked() {
        return isLocked;
    }

    public void setIsLocked(String isLocked) {
        this.isLocked = isLocked;
    }

    public String getCanFlowOver() {
        return canFlowOver;
    }

    public void setCanFlowOver(String canFlowOver) {
        this.canFlowOver = canFlowOver;
    }

    public String getCanPrint() {
        return canPrint;
    }

    public void setCanPrint(String canPrint) {
        this.canPrint = canPrint;
    }

    public String getSegmentLabel() {
        return segmentLabel;
    }

    public void setSegmentLabel(String segmentLabel) {
        this.segmentLabel = segmentLabel;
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
        this.screenName = this.gUiRecordsToElementsId.getScreenName();
    }
    

}