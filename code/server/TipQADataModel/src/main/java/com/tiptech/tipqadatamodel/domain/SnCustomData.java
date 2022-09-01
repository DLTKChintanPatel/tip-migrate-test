// LINT_TAG 80A4C49090F0E4FF471C27DEBDFA8A6F2E71FC9DD71B15692808A51900FA639E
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

import java.math.BigDecimal;
import java.util.Date;


public class SnCustomData extends DomainBase {
    
    private long SnCustomDataPk;
    private String textValue;
    private BigDecimal  numberValue;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateValue;
    private long textMtsn;
    private long attachmentGrp;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date startTime;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date endTime;
    private Long elapsedTime;
    private String whoModified;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date dateModified;
    private long revision;
    private long snsn;
    private long GUiElementsFk;
    private long elementId;
    private String businessUnit;
    private long snTransHistSnsn;
    private String serialNum;
    private String screenName;
    private String batchNumber;
    private String rStatus;
    private Long pieceSequence;

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

    public long getSnCustomDataPk() {
        return SnCustomDataPk;
    }

    public void setSnCustomDataPk(long SnCustomDataPk) {
        this.SnCustomDataPk = SnCustomDataPk;
    }

    public String getTextValue() {
        return textValue;
    }

    public void setTextValue(String textValue) {
        this.textValue = textValue;
    }

    public BigDecimal getNumberValue() {
        return numberValue;
    }

    public void setNumberValue(BigDecimal numberValue) {
        this.numberValue = numberValue;
    }

    public Date getDateValue() {
        return dateValue;
    }

    public void setDateValue(Date dateValue) {
        this.dateValue = dateValue;
    }

    public long getTextMtsn() {
        return textMtsn;
    }

    public void setTextMtsn(long textMtsn) {
        this.textMtsn = textMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public Date getStartTime() {
        return startTime;
    }

    public void setStartTime(Date startTime) {
        this.startTime = startTime;
    }

    public Date getEndTime() {
        return endTime;
    }

    public void setEndTime(Date endTime) {
        this.endTime = endTime;
    }

    public Long getElapsedTime() {
        return elapsedTime;
    }

    public void setElapsedTime(Long elapsedTime) {
        this.elapsedTime = elapsedTime;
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

    public long getSnsn() {
        return snsn;
    }

    public void setSnsn(long snsn) {
        this.snsn = snsn;
    }

    public long getGUiElementsFk() {
        return GUiElementsFk;
    }

    public void setGUiElementsFk(long GUiElementsFk) {
        this.GUiElementsFk = GUiElementsFk;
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

    public long getSnTransHistSnsn() {
        return snTransHistSnsn;
    }

    public void setSnTransHistSnsn(long snTransHistSnsn) {
        this.snTransHistSnsn = snTransHistSnsn;
    }

    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
    }

    public String getBatchNumber() {
        return batchNumber;
    }

    public void setBatchNumber(String batchNumber) {
        this.batchNumber = batchNumber;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }


    public Long getPieceSequence() {
        return pieceSequence;
    }

    public void setPieceSequence(Long pieceSequence) {
        this.pieceSequence = pieceSequence;
    }

    @Override
    public String toString() {
        return "SnCustomData{" +
                "SnCustomDataPk=" + SnCustomDataPk +
                ", textValue='" + textValue + '\'' +
                ", numberValue=" + numberValue +
                ", dateValue=" + dateValue +
                ", textMtsn=" + textMtsn +
                ", attachmentGrp=" + attachmentGrp +
                ", startTime=" + startTime +
                ", endTime=" + endTime +
                ", elapsedTime=" + elapsedTime +
                ", whoModified='" + whoModified + '\'' +
                ", dateModified=" + dateModified +
                ", revision=" + revision +
                ", snsn=" + snsn +
                ", GUiElementsFk=" + GUiElementsFk +
                ", elementId=" + elementId +
                ", businessUnit='" + businessUnit + '\'' +
                ", snTransHistSnsn=" + snTransHistSnsn +
                ", serialNum='" + serialNum + '\'' +
                ", screenName='" + screenName + '\'' +
                ", batchNumber='" + batchNumber + '\'' +
                ", rStatus='" + rStatus + '\'' +
                ", pieceSequence=" + pieceSequence +
                '}';
    }
}
