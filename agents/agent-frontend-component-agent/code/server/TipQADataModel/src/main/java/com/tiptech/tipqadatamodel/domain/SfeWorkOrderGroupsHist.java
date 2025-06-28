// LINT_TAG 53532990B6A16CF37B7C095640EDA3C765126421854B9DEED0B81F42FC0C2893
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class SfeWorkOrderGroupsHist extends DomainBase {
    private long sfeWorkOrdersGroupHistPk;
    private long sfeWorkOrderGroupsPk;
    private String groupNumber;
    private String whoModified;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateModified;
    private long revision;
    private Long groupQuantity;
    private String groupStatus;
    private String businessUnit;
    private long snsn;
    private String startLoginId;
    private String stopLoginId;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date startDateTime;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date stopDateTime;
    private String batchNumber;
    private long groupNoteMtsn;
    private long groupNoteAttachGrp;
    private String serialNum;

    public String getBatchNumber() {
        return batchNumber;
    }

    public void setBatchNumber(String batchNumber) {
        this.batchNumber = batchNumber;
    }


    public long getSfeWorkOrdersGroupHistPk() {
        return sfeWorkOrdersGroupHistPk;
    }

    public void setSfeWorkOrdersGroupHistPk(long sfeWorkOrdersGroupHistPk) {
        this.sfeWorkOrdersGroupHistPk = sfeWorkOrdersGroupHistPk;
    }

    public long getSfeWorkOrderGroupsPk() {
        return sfeWorkOrderGroupsPk;
    }

    public void setSfeWorkOrderGroupsPk(long sfeWorkOrderGroupsPk) {
        this.sfeWorkOrderGroupsPk = sfeWorkOrderGroupsPk;
    }

    public String getGroupNumber() {
        return groupNumber;
    }

    public void setGroupNumber(String groupNumber) {
        this.groupNumber = groupNumber;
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

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public Long getGroupQuantity() {
        return groupQuantity;
    }

    public void setGroupQuantity(Long groupQuantity) {
        this.groupQuantity = groupQuantity;
    }

    public String getGroupStatus() {
        return groupStatus;
    }

    public void setGroupStatus(String groupStatus) {
        this.groupStatus = groupStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getSnsn() {
        return snsn;
    }

    public void setSnsn(long snsn) {
        this.snsn = snsn;
    }

    public String getStartLoginId() {
        return startLoginId;
    }

    public void setStartLoginId(String startLoginId) {
        this.startLoginId = startLoginId;
    }

    public String getStopLoginId() {
        return stopLoginId;
    }

    public void setStopLoginId(String stopLoginId) {
        this.stopLoginId = stopLoginId;
    }

    public Date getStartDateTime() {
        return startDateTime;
    }

    public void setStartDateTime(Date startDateTime) {
        this.startDateTime = startDateTime;
    }

    public Date getStopDateTime() {
        return stopDateTime;
    }

    public void setStopDateTime(Date stopDateTime) {
        this.stopDateTime = stopDateTime;
    }

    public long getGroupNoteMtsn() {
        return groupNoteMtsn;
    }

    public void setGroupNoteMtsn(long groupNoteMtsn) {
        this.groupNoteMtsn = groupNoteMtsn;
    }

    public long getGroupNoteAttachGrp() {
        return groupNoteAttachGrp;
    }

    public void setGroupNoteAttachGrp(long groupNoteAttachGrp) {
        this.groupNoteAttachGrp = groupNoteAttachGrp;
    }

    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
    }
}
