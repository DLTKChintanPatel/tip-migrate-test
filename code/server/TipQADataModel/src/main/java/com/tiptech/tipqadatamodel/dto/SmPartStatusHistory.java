// LINT_TAG 78D5528D0830A97DA0C1DB53C8EA4669005C1CC04A444C3438CE92D12EFF966B
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;

public class SmPartStatusHistory implements SupplierHistoryResponseInt {

    private long srPartNumStatusAuditPk;
    private String supplierNumber;
    private String partNumber;
    private String supplierStatus;
    private String siteCode;
    private String whoModified;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateModified;
    private String hostMrpType;
    private String hostOrganization;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date hostLastImportDate;
    private String businessUnit;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date effectiveFrom;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date effectiveTo;
    private String updateType;
    private long supplierRevision;
    private long srPartNumberStatusPk;
    private String usesSubTierSuppliers;
    private String partDesc;
    private String commRefNum;

    public long getSrPartNumStatusAuditPk() {
        return srPartNumStatusAuditPk;
    }

    public void setSrPartNumStatusAuditPk(long srPartNumStatusAuditPk) {
        this.srPartNumStatusAuditPk = srPartNumStatusAuditPk;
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

    public String getHostMrpType() {
        return hostMrpType;
    }

    public void setHostMrpType(String hostMrpType) {
        this.hostMrpType = hostMrpType;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Date getEffectiveFrom() {
        return effectiveFrom;
    }

    public void setEffectiveFrom(Date effectiveFrom) {
        this.effectiveFrom = effectiveFrom;
    }

    public Date getEffectiveTo() {
        return effectiveTo;
    }

    public void setEffectiveTo(Date effectiveTo) {
        this.effectiveTo = effectiveTo;
    }

    public String getUpdateType() {
        return updateType;
    }

    public void setUpdateType(String updateType) {
        this.updateType = updateType;
    }

    public void setSupplierRevision(long supplierRevision) {
        this.supplierRevision = supplierRevision;
    }

    public long getSrPartNumberStatusPk() {
        return srPartNumberStatusPk;
    }

    public void setSrPartNumberStatusPk(long srPartNumberStatusPk) {
        this.srPartNumberStatusPk = srPartNumberStatusPk;
    }

    public String getUsesSubTierSuppliers() {
        return usesSubTierSuppliers;
    }

    public void setUsesSubTierSuppliers(String usesSubTierSuppliers) {
        this.usesSubTierSuppliers = usesSubTierSuppliers;
    }

    @Override
    public long getSupplierRevision() {
        return supplierRevision;
    }

    @Override
    public String getMainRecordIdentity() {
        return String.valueOf(srPartNumberStatusPk);
    }

    @Override
    public long getMtsnForHistory() {
        return 0;
    }

    @Override
    public long getAttachmentGrpForHistory() {
        return 0;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }
}
