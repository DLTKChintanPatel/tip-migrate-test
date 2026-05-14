// LINT_TAG DB35B74DE6A28AA8C52A4D9EEA416FDB39E32FE1CAE181C25CD6882C5592C69C
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.interfaces.CustomData;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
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
@Table(name = "IM_CUSTOM_DATA")
public class ImCustomData extends DomainBase implements CustomData {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "IM_CUSTOM_DATA_PK")
    private long imCustomDataPk;
    @Column(name = "TEXT_VALUE", length = 255)
    private String textValue;
    @Column(name = "NUMBER_VALUE")
    private BigDecimal numberValue;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_VALUE")
    private Date dateValue;
    @Column(name = "TEXT_MTSN", nullable = false)
    private long textMtsn;
    @Column(name = "ATTACHMENT_GRP", nullable = false)
    private long attachmentGrp;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    @Column(name = "START_TIME")
    private Date startTime;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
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
    @Column(name = "G_ITEM_MASTER_PK", nullable = false)
    private long GItemMasterPk;
    @Column(name = "SCREEN_NAME", nullable = false, length = 80)
    private String screenName;
    @Column(name = "G_UI_ELEMENTS_FK", nullable = false)
    private long GUiElementsFk;
    @Column(name = "ELEMENT_ID", nullable = false)
    private long elementId;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "DOC_REVISION")
    private long docRevision;

    public long getImCustomDataPk() {
        return imCustomDataPk;
    }

    public void setImCustomDataPk(long imCustomDataPk) {
        this.imCustomDataPk = imCustomDataPk;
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

    public long getGItemMasterPk() {
        return GItemMasterPk;
    }

    public void setGItemMasterPk(long GItemMasterPk) {
        this.GItemMasterPk = GItemMasterPk;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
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

    public long getDocRevision() {
        return docRevision;
    }

    public void setDocRevision(long docRevision) {
        this.docRevision = docRevision;
    }

    public long getPk() {
        return imCustomDataPk;
    }

    public long getSn() {
        return GItemMasterPk;
    }

    public void setSn(long sn) {
        this.GItemMasterPk = sn;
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