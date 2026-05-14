package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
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
@Table(name = "G_ITEM_MASTER_REL_SEGMENT_AUDIT")
public class GItemMasterRelSegmentAudit extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_ITEM_MASTER_REL_SEGMENT_AUDIT_PK")
    private long GItemMasterRelSegmentAuditPk;
    @Column(name = "G_ITEM_MASTER_REL_SEGMENT_PK", nullable = false)
    private long GItemMasterRelSegmentPk;
    @Column(name = "REVISION")
    private long itemMasterRevision;
    @Column(name = "PART_NUMBER", nullable = false, length = 50)
    private String partNumber;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "ELEMENT_ID", nullable = false)
    private long elementId;
    @Column(name = "ORIG_BUSINESS_UNIT", nullable = false, length = 3)
    private String origBusinessUnit;
    @JsonProperty("RStatus")
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;
    @Column(name = "INTERVAL_HOURS", nullable = false)
    private BigDecimal intervalHours;
    @Column(name = "INTERVAL_HOURS_WARN", nullable = false)
    private BigDecimal intervalHoursWarn;
    @Column(name = "LIFE_LIMIT_HOURS", nullable = false)
    private BigDecimal lifeLimitHours;
    @Column(name = "LIFE_HOURS_WARN", nullable = false)
    private BigDecimal lifeHoursWarn;
    @Column(name = "INTERVAL_USE", nullable = false)
    private BigDecimal intervalUse;
    @Column(name = "INTERVAL_USE_WARN", nullable = false)
    private BigDecimal intervalUseWarn;
    @Column(name = "LIFE_LIMIT_USE", nullable = false)
    private BigDecimal lifeLimitUse;
    @Column(name = "LIFE_USE_WARN", nullable = false)
    private BigDecimal lifeUseWarn;
    @Column(name = "LIFE_USE", nullable = false)
    private BigDecimal lifeUse;
    @Column(name = "WHO_MODIFIED", nullable = false, length = 8)
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", nullable = false, length = 7)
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