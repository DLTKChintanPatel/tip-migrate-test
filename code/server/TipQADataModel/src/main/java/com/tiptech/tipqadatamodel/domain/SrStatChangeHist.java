// LINT_TAG 3A156F284DAD9450091ECD6A9E3A3838DB33A6FD57CF27DB01F1045668B3744B
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

public class SrStatChangeHist extends DomainBase {
    private long srStatChangeHistPk;
    private long supplierRevision;
    private long srStatChangePk;
    private String VNumber;
    private Date CDatetime;
    private String loginid;
    private String newStatus;
    private String CReason;
    private String businessUnit;
    private String supplierStatus;
    private String siteCode;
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
