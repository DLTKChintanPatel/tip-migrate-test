// LINT_TAG EA6C00CA6E91211894D2E11A39300641D8EF6755DC438BEDDA9F6DCF615AB68C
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
@Table(name = "CA_CUSTOM_DATA")
public class CaCustomData extends DomainBase implements CustomData {
    
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "CA_CUSTOM_DATA_PK")
    private long CaCustomDataPk;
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
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "START_TIME")
    private Date startTime;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "END_TIME")
    private Date endTime;
    @Column(name = "ELAPSED_TIME")
    private Long elapsedTime;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED")
    private Date dateModified;
    @Column(name = "REVISION", nullable = false)
    private long revision;
    @Column(name = "CASN", nullable = false)
    private long casn;
    @Column(name = "CA_LETTER", length = 2)
    private String caLetter;
    @Transient
    private Long caLine;
    @Column(name = "SCREEN_NAME", nullable = false, length = 80)
    private String screenName;
    @Column(name = "G_UI_ELEMENTS_FK", nullable = false)
    private long GUiElementsFk;
    @Column(name = "ELEMENT_ID", nullable = false)
    private long elementId;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;

    public CaCustomData() {
    }

    public CaCustomData(String textValue, BigDecimal numberValue, Date dateValue, long textMtsn, String whoModified, Date dateModified, long revision, long casn, String caLetter, String screenName, long GUiElementsFk, long elementId, String businessUnit) {
        this.textValue = textValue;
        this.numberValue = numberValue;
        this.dateValue = dateValue;
        this.textMtsn = textMtsn;
        this.whoModified = whoModified;
        this.dateModified = dateModified;
        this.revision = revision;
        this.casn = casn;
        this.caLetter = caLetter;
        this.screenName = screenName;
        this.GUiElementsFk = GUiElementsFk;
        this.elementId = elementId;
        this.businessUnit = businessUnit;
    }

    public long getPk()  {
        return CaCustomDataPk;
    }

    public long getCaCustomDataPk() {
        return CaCustomDataPk;
    }

    public void setCaCustomDataPk(long CaCustomDataPk) {
        this.CaCustomDataPk = CaCustomDataPk;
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

    public long getCasn() {
        return casn;
    }

    public long getSn() {
        return casn;
    }

    public void setCasn(long casn) {
        this.casn = casn;
    }

    public void setSn(long sn) {
        this.casn = sn;
    }

    public String getCaLetter() {
        return caLetter;
    }

    public String getLetter() {
        return caLetter;
    }

    public void setCaLetter(String caLetter) {
        this.caLetter = caLetter;
    }

    public void setLetter(String letter) {
        this.caLetter = letter;
    }

    public Long getCaLine() {
        return caLine;
    }

    public Long getLine() {
        return caLine;
    }

    public void setCaLine(Long caLine) {
        this.caLine = caLine;
    }

    public void setLine(Long line) {
        this.caLine = line;
    }
}