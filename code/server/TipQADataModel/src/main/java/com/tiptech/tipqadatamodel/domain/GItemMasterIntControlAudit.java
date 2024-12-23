package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

public class GItemMasterIntControlAudit extends DomainBase {
    private long gItemMasterIntControlAuditPk;
    private long gItemMasterIntControlPk;
    private long itemMasterRevision;
    private String partNumber;
    private String businessUnit;
    private String controlType;
    private BigDecimal interval;
    private BigDecimal warnAt;
    private String lifeLimited;
    private BigDecimal lifeLimit;
    private BigDecimal lifeLimitWarnAt;
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;

    public long getgItemMasterIntControlAuditPk() {
        return gItemMasterIntControlAuditPk;
    }

    public void setgItemMasterIntControlAuditPk(long gItemMasterIntControlAuditPk) {
        this.gItemMasterIntControlAuditPk = gItemMasterIntControlAuditPk;
    }

    public long getgItemMasterIntControlPk() {
        return gItemMasterIntControlPk;
    }

    public void setgItemMasterIntControlPk(long gItemMasterIntControlPk) {
        this.gItemMasterIntControlPk = gItemMasterIntControlPk;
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
}
