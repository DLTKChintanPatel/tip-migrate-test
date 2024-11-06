package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

public class GItemMasterRelSegmentAudit extends DomainBase {
    private long GItemMasterRelSegmentAuditPk;
    private long GItemMasterRelSegmentPk;
    private long itemMasterRevision;
    private String partNumber;
    private String businessUnit;
    private long elementId;
    private String origBusinessUnit;
    @JsonProperty("RStatus")
    private String RStatus;
    private BigDecimal intervalHours;
    private BigDecimal intervalHoursWarn;
    private BigDecimal lifeLimitHours;
    private BigDecimal lifeHoursWarn;
    private BigDecimal intervalUse;
    private BigDecimal intervalUseWarn;
    private BigDecimal lifeLimitUse;
    private BigDecimal lifeUseWarn;
    private BigDecimal lifeUse;
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;

    public long getGItemMasterRelSegmentAuditPk() {
        return GItemMasterRelSegmentAuditPk;
    }

    public void setGItemMasterRelSegmentAuditPk(long GItemMasterRelSegmentAuditPk) {
        this.GItemMasterRelSegmentAuditPk = GItemMasterRelSegmentAuditPk;
    }

    public long getGItemMasterRelSegmentPk() {
        return GItemMasterRelSegmentPk;
    }

    public void setGItemMasterRelSegmentPk(long GItemMasterRelSegmentPk) {
        this.GItemMasterRelSegmentPk = GItemMasterRelSegmentPk;
    }

    public long getItemMasterRevision() {
        return itemMasterRevision;
    }

    public void setItemMasterRevision(long itemMasterRevision) {
        this.itemMasterRevision = itemMasterRevision;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getElementId() {
        return elementId;
    }

    public void setElementId(long elementId) {
        this.elementId = elementId;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public BigDecimal getIntervalHours() {
        return intervalHours;
    }

    public void setIntervalHours(BigDecimal intervalHours) {
        this.intervalHours = intervalHours;
    }

    public BigDecimal getIntervalHoursWarn() {
        return intervalHoursWarn;
    }

    public void setIntervalHoursWarn(BigDecimal intervalHoursWarn) {
        this.intervalHoursWarn = intervalHoursWarn;
    }

    public BigDecimal getLifeLimitHours() {
        return lifeLimitHours;
    }

    public void setLifeLimitHours(BigDecimal lifeLimitHours) {
        this.lifeLimitHours = lifeLimitHours;
    }

    public BigDecimal getLifeHoursWarn() {
        return lifeHoursWarn;
    }

    public void setLifeHoursWarn(BigDecimal lifeHoursWarn) {
        this.lifeHoursWarn = lifeHoursWarn;
    }

    public BigDecimal getIntervalUse() {
        return intervalUse;
    }

    public void setIntervalUse(BigDecimal intervalUse) {
        this.intervalUse = intervalUse;
    }

    public BigDecimal getIntervalUseWarn() {
        return intervalUseWarn;
    }

    public void setIntervalUseWarn(BigDecimal intervalUseWarn) {
        this.intervalUseWarn = intervalUseWarn;
    }

    public BigDecimal getLifeLimitUse() {
        return lifeLimitUse;
    }

    public void setLifeLimitUse(BigDecimal lifeLimitUse) {
        this.lifeLimitUse = lifeLimitUse;
    }

    public BigDecimal getLifeUseWarn() {
        return lifeUseWarn;
    }

    public void setLifeUseWarn(BigDecimal lifeUseWarn) {
        this.lifeUseWarn = lifeUseWarn;
    }

    public BigDecimal getLifeUse() {
        return lifeUse;
    }

    public void setLifeUse(BigDecimal lifeUse) {
        this.lifeUse = lifeUse;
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
}
