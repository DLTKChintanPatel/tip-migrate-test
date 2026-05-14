// LINT_TAG 26519155D9BC35349F20286943A93D4FAC68917C6B5920CD6A1E3782A8663169
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;


import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author pkk
 */
@Entity
@Table(name = "AM_AUDIT_TO_CRIT_HIST")
public class AmAuditToCritHist extends DomainBase  {

    @EmbeddedId
    private AmAuditToCritHistId amAuditToCritHistId;
    @Column(name = "AM_AUDIT_TO_CRIT_PK", nullable = false)
    private long amAuditToCritPk;
    @Transient
    private String auditTypeCode;
    @Transient
    private String critCode;
    @Transient
    private String businessUnit;
    @Column(name = "ORIG_BUSINESS_UNIT", nullable = false, length = 3)
    private String origBusinessUnit;
    @Column(name = "R_STATUS", length = 1)
    private String RStatus;
    @Transient
    private Date dateModified;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;

    public AmAuditToCritHist() {
        this.amAuditToCritHistId = new AmAuditToCritHistId();
    }

    public AmAuditToCritHist(long amAuditToCritPk, String auditTypeCode, String critCode, String businessUnit, String origBusinessUnit, String RStatus, Date dateModified, String whoModified) {
        this.amAuditToCritPk = amAuditToCritPk;
        this.auditTypeCode = auditTypeCode;
        this.critCode = critCode;
        this.businessUnit = businessUnit;
        this.origBusinessUnit = origBusinessUnit;
        this.RStatus = RStatus;
        this.whoModified = whoModified;
        this.amAuditToCritHistId = new AmAuditToCritHistId(auditTypeCode, critCode, businessUnit, dateModified);
    }

    public long getAmAuditToCritPk() {
        return amAuditToCritPk;
    }

    public void setAmAuditToCritPk(long amAuditToCritPk) {
        this.amAuditToCritPk = amAuditToCritPk;
    }

    public String getAuditTypeCode() {
        return auditTypeCode;
    }

    public void setAuditTypeCode(String auditTypeCode) {
        this.auditTypeCode = auditTypeCode;
        this.amAuditToCritHistId.setAuditTypeCode(auditTypeCode);
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
        this.amAuditToCritHistId.setCritCode(critCode);
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
        this.amAuditToCritHistId.setBusinessUnit(businessUnit);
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

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
        this.amAuditToCritHistId.setDateModified(dateModified);
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public AmAuditToCritHistId getAmAuditToCritHistId() {
        return amAuditToCritHistId;
    }

    public void setAmAuditToCritHistId(AmAuditToCritHistId amAuditToCritHistId) {
        this.amAuditToCritHistId = amAuditToCritHistId;
        this.auditTypeCode = this.amAuditToCritHistId.getAuditTypeCode();
        this.critCode = this.amAuditToCritHistId.getCritCode();
        this.businessUnit = this.amAuditToCritHistId.getBusinessUnit();
        this.dateModified = this.amAuditToCritHistId.getDateModified();
    }

}