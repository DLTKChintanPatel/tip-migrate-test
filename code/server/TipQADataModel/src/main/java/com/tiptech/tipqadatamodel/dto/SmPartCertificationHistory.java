// LINT_TAG 78D5528D0830A97DA0C1DB53C8EA4669005C1CC04A444C3438CE92D12EFF966B
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;

public class SmPartCertificationHistory implements SupplierHistoryResponseInt {

    private long srPnCertAuditPk;
    private String supplierNumber;
    private String partNumber;
    private String certificationFlag;
    private String loginId;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date changeDate;
    private String businessUnit;
    private String siteCode;
    private Long pnCertMtsn;
    private long pnCertAttachmentGrp;
    private String recordStatus;
    private String pnCertRevCode;
    private String skipLotApproved;
    private String mfgPartNumber;
    private String hostOrganization;
    private long srPnCertPk;
    private long supplierRevision;
    private String partDescription;

    public long getSrPnCertAuditPk() {
        return srPnCertAuditPk;
    }

    public void setSrPnCertAuditPk(long srPnCertAuditPk) {
        this.srPnCertAuditPk = srPnCertAuditPk;
    }

    public String getSupplierNumber() {
        return supplierNumber;
    }

    public void setSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getCertificationFlag() {
        return certificationFlag;
    }

    public void setCertificationFlag(String certificationFlag) {
        this.certificationFlag = certificationFlag;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public Date getChangeDate() {
        return changeDate;
    }

    public void setChangeDate(Date changeDate) {
        this.changeDate = changeDate;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public Long getPnCertMtsn() {
        return pnCertMtsn;
    }

    public void setPnCertMtsn(Long pnCertMtsn) {
        this.pnCertMtsn = pnCertMtsn;
    }

    public long getPnCertAttachmentGrp() {
        return pnCertAttachmentGrp;
    }

    public void setPnCertAttachmentGrp(long pnCertAttachmentGrp) {
        this.pnCertAttachmentGrp = pnCertAttachmentGrp;
    }

    public String getRecordStatus() {
        return recordStatus;
    }

    public void setRecordStatus(String recordStatus) {
        this.recordStatus = recordStatus;
    }

    public String getPnCertRevCode() {
        return pnCertRevCode;
    }

    public void setPnCertRevCode(String pnCertRevCode) {
        this.pnCertRevCode = pnCertRevCode;
    }

    public String getSkipLotApproved() {
        return skipLotApproved;
    }

    public void setSkipLotApproved(String skipLotApproved) {
        this.skipLotApproved = skipLotApproved;
    }

    public String getMfgPartNumber() {
        return mfgPartNumber;
    }

    public void setMfgPartNumber(String mfgPartNumber) {
        this.mfgPartNumber = mfgPartNumber;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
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
        return String.valueOf(getSrPnCertPk());
    }

    @Override
    public long getMtsnForHistory() {
        return getPnCertMtsn();
    }

    @Override
    public long getAttachmentGrpForHistory() {
        return getPnCertAttachmentGrp();
    }

    public void setSupplierRevision(long supplierRevision) {
        this.supplierRevision = supplierRevision;
    }

    public String getPartDescription() {
        return partDescription;
    }

    public void setPartDescription(String partDescription) {
        this.partDescription = partDescription;
    }
}
