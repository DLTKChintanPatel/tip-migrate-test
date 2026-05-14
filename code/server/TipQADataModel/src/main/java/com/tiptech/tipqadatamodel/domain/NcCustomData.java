// LINT_TAG 59318F822A81E3B8D09038930CB62469AE0C74E3E07A047CD35E1E08842AA71
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.interfaces.CustomData;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "NC_CUSTOM_DATA")
public class NcCustomData extends DomainBase implements CustomData {
    
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "NC_CUSTOM_DATA_PK")
    private long NcCustomDataPk;
    @Column(name = "TEXT_VALUE", length = 255)
    private String textValue;
    @Column(name = "NUMBER_VALUE")
    private BigDecimal  numberValue;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_VALUE")
    private Date dateValue;
    @Column(name = "TEXT_MTSN", nullable = false)
    private long textMtsn;
    @Column(name = "ATTACHMENT_GRP", nullable = false)
    private long attachmentGrp;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    @Column(name = "START_TIME")
    private Date startTime;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    @Column(name = "END_TIME")
    private Date endTime;
    @Column(name = "ELAPSED_TIME")
    private Long elapsedTime;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED")
    private Date dateModified;
    @Column(name = "REVISION", nullable = false)
    private long revision;
    @Column(name = "NCSN", nullable = false)
    private long ncsn;
    @Column(name = "NC_LETTER", length = 2)
    private String ncLetter;
    @Column(name = "NC_LINE")
    private Long ncLine;
    @Column(name = "SCREEN_NAME", nullable = false, length = 80)
    private String screenName;
    @Column(name = "G_UI_ELEMENTS_FK", nullable = false)
    private long GUiElementsFk;
    @Column(name = "ELEMENT_ID", nullable = false)
    private long elementId;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "DOC_REVISION")
    private Long docRevision;

    public NcCustomData() {
    }

    public NcCustomData(String textValue, BigDecimal numberValue, String whoModified, Date dateModified, long revision, long ncsn, String ncLetter, Long ncLine, String screenName, long GUiElementsFk, long elementId, String businessUnit) {
        this.textValue = textValue;
        this.numberValue = numberValue;
        this.whoModified = whoModified;
        this.dateModified = dateModified;
        this.revision = revision;
        this.ncsn = ncsn;
        this.ncLetter = ncLetter;
        this.ncLine = ncLine;
        this.screenName = screenName;
        this.GUiElementsFk = GUiElementsFk;
        this.elementId = elementId;
        this.businessUnit = businessUnit;
    }

    public NcCustomData(String textValue, BigDecimal numberValue, Date dateValue, long textMtsn, String whoModified, Date dateModified, long revision, long ncsn, String ncLetter, Long ncLine, String screenName, long GUiElementsFk, long elementId, String businessUnit) {
        this.textValue = textValue;
        this.numberValue = numberValue;
        this.dateValue = dateValue;
        this.textMtsn = textMtsn;
        this.whoModified = whoModified;
        this.dateModified = dateModified;
        this.revision = revision;
        this.ncsn = ncsn;
        this.ncLetter = ncLetter;
        this.ncLine = ncLine;
        this.screenName = screenName;
        this.GUiElementsFk = GUiElementsFk;
        this.elementId = elementId;
        this.businessUnit = businessUnit;
    }

    public long getNcCustomDataPk() {
        return NcCustomDataPk;
    }

    public void setNcCustomDataPk(long NcCustomDataPk) {
        this.NcCustomDataPk = NcCustomDataPk;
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

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public Long getNcLine() {
        return ncLine;
    }

    public void setNcLine(Long ncLine) {
        this.ncLine = ncLine;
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

    public Long getDocRevision() {
        return docRevision;
    }

    public void setDocRevision(Long docRevision) {
        this.docRevision = docRevision;
    }

    public long getPk() {
        return NcCustomDataPk;
    }

    public long getSn() {
        return ncsn;
    }

    public void setSn(long sn) {
        this.ncsn = sn;
    }

    public String getLetter() {
        return ncLetter;
    }

    public void setLetter(String letter) {
        this.ncLetter = letter;
    }

    public Long getLine() {
        return ncLine;
    }

    public void setLine(Long line) {
        this.ncLine = line;
    }
}