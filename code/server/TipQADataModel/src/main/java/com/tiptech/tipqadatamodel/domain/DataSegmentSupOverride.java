// LINT_TAG 9D5051820D678CE1D49B253A129C3A2A49BF1DEEBFC7FD654C96C7A81178A27A

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class DataSegmentSupOverride {
    private long dataSegmentSupOverridePk;
    private long batchPk;
    private long elementId;
    private String businessUnit;
    private long elementRevision;
    private long overrideMtsn;
    private long overrideAttachmentGrp;
    private String whoApproved;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateApproved;
    private String overriddenFor;

    //non db fields
    String comments;

    public long getDataSegmentSupOverridePk() {
        return dataSegmentSupOverridePk;
    }

    public void setDataSegmentSupOverridePk(long dataSegmentSupOverridePk) {
        this.dataSegmentSupOverridePk = dataSegmentSupOverridePk;
    }

    public long getBatchPk() {
        return batchPk;
    }

    public void setBatchPk(long batchPk) {
        this.batchPk = batchPk;
    }

    public long getElementId() {
        return elementId;
    }

    public void setElementId(long elementId) {
        this.elementId = elementId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getElementRevision() {
        return elementRevision;
    }

    public void setElementRevision(long elementRevision) {
        this.elementRevision = elementRevision;
    }

    public long getOverrideMtsn() {
        return overrideMtsn;
    }

    public void setOverrideMtsn(long overrideMtsn) {
        this.overrideMtsn = overrideMtsn;
    }

    public long getOverrideAttachmentGrp() {
        return overrideAttachmentGrp;
    }

    public void setOverrideAttachmentGrp(long overrideAttachmentGrp) {
        this.overrideAttachmentGrp = overrideAttachmentGrp;
    }

    public String getWhoApproved() {
        return whoApproved;
    }

    public void setWhoApproved(String whoApproved) {
        this.whoApproved = whoApproved;
    }

    public Date getDateApproved() {
        return dateApproved;
    }

    public void setDateApproved(Date dateApproved) {
        this.dateApproved = dateApproved;
    }

    public String getOverriddenFor() {
        return overriddenFor;
    }

    public void setOverriddenFor(String overriddenFor) {
        this.overriddenFor = overriddenFor;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comment) {
        this.comments = comment;
    }
}
