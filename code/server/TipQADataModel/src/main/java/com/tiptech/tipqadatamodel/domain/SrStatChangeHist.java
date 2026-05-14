// LINT_TAG 3A156F284DAD9450091ECD6A9E3A3838DB33A6FD57CF27DB01F1045668B3744B
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "SR_STAT_CHANGE_HIST")
public class SrStatChangeHist extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "SR_STAT_CHANGE_HIST_PK")
    private long srStatChangeHistPk;
    @Column(name = "SUPPLIER_REVISION", nullable = false)
    private long supplierRevision;
    @Column(name = "SR_STAT_CHANGE_PK", nullable = false)
    private long srStatChangePk;
    @Column(name = "V_NUMBER", nullable = false, length = 30)
    private String VNumber;
    @Column(name = "C_DATETIME", nullable = false, length = 7)
    private Date CDatetime;
    @Column(name = "LOGINID", length = 8)
    private String loginid;
    @Column(name = "NEW_STATUS", length = 3)
    private String newStatus;
    @Column(name = "C_REASON", length = 48)
    private String CReason;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "SUPPLIER_STATUS", nullable = false, length = 20)
    private String supplierStatus;
    @Column(name = "SITE_CODE", nullable = false, length = 15)
    private String siteCode;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;

    public long getSrStatChangeHistPk() {
        return srStatChangeHistPk;
    }

    public void setSrStatChangeHistPk(long srStatChangeHistPk) {
        this.srStatChangeHistPk = srStatChangeHistPk;
    }

    public long getSupplierRevision() {
        return supplierRevision;
    }

    public void setSupplierRevision(long supplierRevision) {
        this.supplierRevision = supplierRevision;
    }

    public long getSrStatChangePk() {
        return srStatChangePk;
    }

    public void setSrStatChangePk(long srStatChangePk) {
        this.srStatChangePk = srStatChangePk;
    }

    public String getVNumber() {
        return VNumber;
    }

    public void setVNumber(String VNumber) {
        this.VNumber = VNumber;
    }

    public Date getCDatetime() {
        return CDatetime;
    }

    public void setCDatetime(Date CDatetime) {
        this.CDatetime = CDatetime;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public String getNewStatus() {
        return newStatus;
    }

    public void setNewStatus(String newStatus) {
        this.newStatus = newStatus;
    }

    public String getCReason() {
        return CReason;
    }

    public void setCReason(String CReason) {
        this.CReason = CReason;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSupplierStatus() {
        return supplierStatus;
    }

    public void setSupplierStatus(String supplierStatus) {
        this.supplierStatus = supplierStatus;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }
}