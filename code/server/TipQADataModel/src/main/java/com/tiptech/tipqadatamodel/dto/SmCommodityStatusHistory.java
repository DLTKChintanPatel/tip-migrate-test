// LINT_TAG 5A71D09B07E72D00BA45C187A98A5A4D05AF829458A34BBE5E6183AC270AF63D
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;

public class SmCommodityStatusHistory implements SupplierHistoryResponseInt {

    private long srCommodityStatusAuditPk;
    private String supplierNumber;
    private String commRefNum;
    private String supplierStatus;
    private String siteCode;
    private String whoModified;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateModified;
    private String businessUnit;
    private String updateType;
    private long srPnCertPk;
    private long supplierRevision;
    private String commDesc;
    private long srCommodityStatusPk;

    public long getSrCommodityStatusAuditPk() {
        return srCommodityStatusAuditPk;
    }

    public void setSrCommodityStatusAuditPk(long srCommodityStatusAuditPk) {
        this.srCommodityStatusAuditPk = srCommodityStatusAuditPk;
    }

    public String getSupplierNumber() {
        return supplierNumber;
    }

    public void setSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
    }

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getUpdateType() {
        return updateType;
    }

    public void setUpdateType(String updateType) {
        this.updateType = updateType;
    }

    public long getSrPnCertPk() {
        return srPnCertPk;
    }

    public void setSrPnCertPk(long srPnCertPk) {
        this.srPnCertPk = srPnCertPk;
    }

    @Override
    public long getSupplierRevision() {
        return supplierRevision;
    }

    @Override
    public String getMainRecordIdentity() {
        return String.valueOf(srCommodityStatusPk);
    }

    @Override
    public long getMtsnForHistory() {
        return 0;
    }

    @Override
    public long getAttachmentGrpForHistory() {
        return 0;
    }

    public void setSupplierRevision(long supplierRevision) {
        this.supplierRevision = supplierRevision;
    }

    public String getCommDesc() {
        return commDesc;
    }

    public void setCommDesc(String commDesc) {
        this.commDesc = commDesc;
    }

    public long getSrCommodityStatusPk() {
        return srCommodityStatusPk;
    }

    public void setSrCommodityStatusPk(long srCommodityStatusPk) {
        this.srCommodityStatusPk = srCommodityStatusPk;
    }
}
