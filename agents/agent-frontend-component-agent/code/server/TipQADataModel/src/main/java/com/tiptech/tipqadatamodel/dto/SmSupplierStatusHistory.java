// LINT_TAG 7309E88E578430DAAA3FF62827CF7FF58F02FB1D23F96DE1E97A7F1D7255081E
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class SmSupplierStatusHistory implements SupplierHistoryResponseInt {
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
    private String statusDesc;

    public long getSrStatChangeHistPk() {
        return srStatChangeHistPk;
    }

    public void setSrStatChangeHistPk(long srStatChangeHistPk) {
        this.srStatChangeHistPk = srStatChangeHistPk;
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

    public String getStatusDesc() {
        return statusDesc;
    }

    public void setStatusDesc(String statusDesc) {
        this.statusDesc = statusDesc;
    }

    @Override
    public long getSupplierRevision() {
        return supplierRevision;
    }

    @Override
    public String getMainRecordIdentity() {
        return String.valueOf(srStatChangePk);
    }

    @Override
    public long getMtsnForHistory() {
        return 0;
    }

    @Override
    public long getAttachmentGrpForHistory() {
        return 0;
    }
}
