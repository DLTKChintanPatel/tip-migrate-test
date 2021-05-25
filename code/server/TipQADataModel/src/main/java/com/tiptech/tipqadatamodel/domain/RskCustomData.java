// LINT_TAG A7207D729001100104510FA71E8BBAA5D41137F4C503576991E82D87AF974148
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.interfaces.CustomData;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.math.BigDecimal;
import java.util.Date;


public class RskCustomData extends DomainBase implements CustomData {

    private long rskCustomDataPk;
    private String textValue;
    private BigDecimal  numberValue;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateValue;
    private long textMtsn;
    private long attachmentGrp;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date startTime;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date endTime;
    private Long elapsedTime;
    private String whoModified;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateModified;
    private long revision;
    private long rsksn;
    private String screenName;
    private long GUiElementsFk;
    private long elementId;
    private String businessUnit;

    public RskCustomData() {
    }

    public long getPk()  {
        return rskCustomDataPk;
    }

    public long getRskCustomDataPk() {
        return rskCustomDataPk;
    }

    public void setRskCustomDataPk(long apqCustomDataPk) {
        this.rskCustomDataPk = apqCustomDataPk;
    }

    public long getRsksn() {
        return rsksn;
    }

    public void setRsksn(long rsksn) {
        this.rsksn = rsksn;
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

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getSn() {
        return rsksn;
    }

    public void setSn(long sn) {
        this.rsksn = sn;
    }

    public String getLetter() {
        return null;
    }

    public void setLetter(String letter) {
    }

    public Long getLine() {
        return null;
    }

    public void setLine(Long line) {
    }
}