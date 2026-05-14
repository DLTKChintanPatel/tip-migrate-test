// LINT_TAG A2E391EF6D0149771395DCBCDAB30DCF8476E2931EEA0C4CABF0DD2CD68CE02D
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

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author Paul
 */
@Entity
@Table(name = "G_ITEM_MASTER_INT_CONTROL")
public class GItemMasterIntControl {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_ITEM_MASTER_INT_CONTROL_PK")
    private long gItemMasterIntControlPk;
    @Column(name = "PART_NUMBER", nullable = false, length = 50)
    private String partNumber;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "CONTROL_TYPE", nullable = false, length = 5)
    private String controlType;
    @Column(name = "INTERVAL")
    private BigDecimal interval;
    @Column(name = "WARN_AT")
    private BigDecimal warnAt;
    @Column(name = "LIFE_LIMITED", nullable = false, length = 1)
    private String lifeLimited;
    @Column(name = "LIFE_LIMIT")
    private BigDecimal lifeLimit;
    @Column(name = "LIFE_LIMIT_WARN_AT")
    private BigDecimal lifeLimitWarnAt;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;
    @Column(name = "REVISION")
    private long itemMasterRevision;

    public long getgItemMasterIntControlPk() {
        return gItemMasterIntControlPk;
    }

    public void setgItemMasterIntControlPk(long gItemMasterIntControlPk) {
        this.gItemMasterIntControlPk = gItemMasterIntControlPk;
    }

    public GItemMasterIntControl() {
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

    public String getControlType() {
        return controlType;
    }

    public void setControlType(String controlType) {
        this.controlType = controlType;
    }

    public BigDecimal getInterval() {
        return interval;
    }

    public void setInterval(BigDecimal interval) {
        this.interval = interval;
    }

    public BigDecimal getWarnAt() {
        return warnAt;
    }

    public void setWarnAt(BigDecimal warnAt) {
        this.warnAt = warnAt;
    }

    public String getLifeLimited() {
        return lifeLimited;
    }

    public void setLifeLimited(String lifeLimited) {
        this.lifeLimited = lifeLimited;
    }

    public BigDecimal getLifeLimit() {
        return lifeLimit;
    }

    public void setLifeLimit(BigDecimal lifeLimit) {
        this.lifeLimit = lifeLimit;
    }

    public BigDecimal getLifeLimitWarnAt() {
        return lifeLimitWarnAt;
    }

    public void setLifeLimitWarnAt(BigDecimal lifeLimitWarnAt) {
        this.lifeLimitWarnAt = lifeLimitWarnAt;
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

    public long getItemMasterRevision() {
        return itemMasterRevision;
    }

    public void setItemMasterRevision(long itemMasterRevision) {
        this.itemMasterRevision = itemMasterRevision;
    }
}