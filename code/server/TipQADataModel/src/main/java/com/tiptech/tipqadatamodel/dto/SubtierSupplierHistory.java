package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;

import java.math.BigDecimal;

import static java.util.Objects.isNull;

public class SubtierSupplierHistory implements SupplierHistoryResponseInt {

    private String supplierNumber;
    private String supplierName;
    private String supplierType;
    private String tier;
    private String supplierStatus;
    private String MRPStatus;
    private String parentNumber;
    private String srCategory;
    private String busCode;
    private String toolMfgOnly;
    private String subTierType;
    private String businessUnit;
    private String issuingAgencyCode;
    private String enterpriseIdentifier;
    private String siteCode;
    private long gVendorPk;
    private long supplierRevision;
    private long GVendorSubtiersHistPk;

    public SubtierSupplierHistory() {
    }

    public SubtierSupplierHistory(Object[] queryResult, String level) {
        this.tier = level;
        this.supplierNumber = StringHelper.getStringValueFromQueryResult(queryResult[0]);
        this.supplierName = StringHelper.getStringValueFromQueryResult(queryResult[1]);
        this.supplierType = StringHelper.getStringValueFromQueryResult(queryResult[2]);
        this.supplierStatus = StringHelper.getStringValueFromQueryResult(queryResult[3]);
        this.MRPStatus = StringHelper.getStringValueFromQueryResult(queryResult[4]);
        this.parentNumber = StringHelper.getStringValueFromQueryResult(queryResult[5]);
        this.srCategory = StringHelper.getStringValueFromQueryResult(queryResult[6]);
        this.busCode = StringHelper.getStringValueFromQueryResult(queryResult[7]);
        this.toolMfgOnly = StringHelper.getStringValueFromQueryResult(queryResult[8]);
        this.subTierType = StringHelper.getStringValueFromQueryResult(queryResult[9]);
        this.businessUnit = StringHelper.getStringValueFromQueryResult(queryResult[10]);
        this.issuingAgencyCode = StringHelper.getStringValueFromQueryResult(queryResult[11]);
        this.enterpriseIdentifier = StringHelper.getStringValueFromQueryResult(queryResult[12]);
        if (!isNull(queryResult[13])) {
            this.gVendorPk = ((BigDecimal) queryResult[13]).longValue();
        }
        this.siteCode = StringHelper.getStringValueFromQueryResult(queryResult[14]);
        if (!isNull(queryResult[15])) {
            this.supplierRevision = ((BigDecimal) queryResult[15]).longValue();
        }
        if (!isNull(queryResult[16])) {
            this.GVendorSubtiersHistPk = ((BigDecimal) queryResult[16]).longValue();
        }
    }

    public String getSupplierNumber() {
        return supplierNumber;
    }

    public void setSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public String getSupplierType() {
        return supplierType;
    }

    public void setSupplierType(String supplierType) {
        this.supplierType = supplierType;
    }

    public String getTier() {
        return tier;
    }

    public void setTier(String tier) {
        this.tier = tier;
    }

    public String getSupplierStatus() {
        return supplierStatus;
    }

    public void setSupplierStatus(String supplierStatus) {
        this.supplierStatus = supplierStatus;
    }

    public String getMRPStatus() {
        return MRPStatus;
    }

    public void setMRPStatus(String MRPStatus) {
        this.MRPStatus = MRPStatus;
    }

    public String getParentNumber() {
        return parentNumber;
    }

    public void setParentNumber(String parentNumber) {
        this.parentNumber = parentNumber;
    }

    public String getSrCategory() {
        return srCategory;
    }

    public void setSrCategory(String srCategory) {
        this.srCategory = srCategory;
    }

    public String getBusCode() {
        return busCode;
    }

    public void setBusCode(String busCode) {
        this.busCode = busCode;
    }

    public String getToolMfgOnly() {
        return toolMfgOnly;
    }

    public void setToolMfgOnly(String toolMfgOnly) {
        this.toolMfgOnly = toolMfgOnly;
    }

    public String getSubTierType() {
        return subTierType;
    }

    public void setSubTierType(String subTierType) {
        this.subTierType = subTierType;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getIssuingAgencyCode() {
        return issuingAgencyCode;
    }

    public void setIssuingAgencyCode(String issuingAgencyCode) {
        this.issuingAgencyCode = issuingAgencyCode;
    }

    public String getEnterpriseIdentifier() {
        return enterpriseIdentifier;
    }

    public void setEnterpriseIdentifier(String enterpriseIdentifier) {
        this.enterpriseIdentifier = enterpriseIdentifier;
    }

    public long getgVendorPk() {
        return gVendorPk;
    }

    public void setgVendorPk(long gVendorPk) {
        this.gVendorPk = gVendorPk;
    }

    public long getSupplierRevision() {
        return supplierRevision;
    }

    @Override
    public String getMainRecordIdentity() {
        return String.valueOf(getGVendorSubtiersHistPk());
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

    public long getGVendorSubtiersHistPk() {
        return GVendorSubtiersHistPk;
    }

    public void setGVendorSubtiersHistPk(long GVendorSubtiersHistPk) {
        this.GVendorSubtiersHistPk = GVendorSubtiersHistPk;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }
}
