// LINT_TAG 9D5051820D678CE1D49B253A129C3A2A49BF1DEEBFC7FD654C96C7A81178A27A

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "DATA_SEGMENT_SUP_OVERRIDE")
public class DataSegmentSupOverride {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "DATA_SEGMENT_SUP_OVERRIDE_PK")
    private long dataSegmentSupOverridePk;
    @Column(name = "BATCH_PK", nullable = false)
    private long batchPk;
    @Column(name = "ELEMENT_ID", nullable = false)
    private long elementId;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "ELEMENT_REVISION", nullable = false)
    private long elementRevision;
    @Column(name = "OVERRIDE_MTSN", nullable = false)
    private long overrideMtsn;
    @Column(name = "OVERRIDE_ATTACHMENT_GRP", nullable = false)
    private long overrideAttachmentGrp;
    @Column(name = "WHO_APPROVED", nullable = false, length = 8)
    private String whoApproved;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "DATE_APPROVED", nullable = false, length = 7)
    private Date dateApproved;
    @Column(name = "OVERRIDDEN_FOR", length = 8)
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