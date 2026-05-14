package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class SrQicRanksAuditId implements Serializable {
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "SR_CATEGORY", nullable = false, length = 30)
    private String srCategory;
    @Column(name = "SUPPLIER_NUMBER", nullable = false, length = 30)
    private String supplierNumber;
    @Column(name = "QIC_CODE", nullable = false, length = 10)
    private String qicCode;
    @Column(name = "SITE_CODE", nullable = false, length = 15)
    private String siteCode;
    @Column(name = "REVISION", nullable = false)
    private long revision;

    public SrQicRanksAuditId() {
    }

    public SrQicRanksAuditId(String businessUnit, String srCategory, String supplierNumber, String qicCode, String siteCode, long revision) {
        this.businessUnit = businessUnit;
        this.srCategory = srCategory;
        this.supplierNumber = supplierNumber;
        this.qicCode = qicCode;
        this.siteCode = siteCode;
        this.revision = revision;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSrCategory() {
        return srCategory;
    }

    public void setSrCategory(String srCategory) {
        this.srCategory = srCategory;
    }

    public String getSupplierNumber() {
        return supplierNumber;
    }

    public void setSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
    }

    public String getQicCode() {
        return qicCode;
    }

    public void setQicCode(String qicCode) {
        this.qicCode = qicCode;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof SrQicRanksAuditId that)) return false;
        return getRevision() == that.getRevision() && Objects.equals(getBusinessUnit(), that.getBusinessUnit()) && Objects.equals(getSrCategory(), that.getSrCategory()) && Objects.equals(getSupplierNumber(), that.getSupplierNumber()) && Objects.equals(getQicCode(), that.getQicCode()) && Objects.equals(getSiteCode(), that.getSiteCode());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getBusinessUnit(), getSrCategory(), getSupplierNumber(), getQicCode(), getSiteCode(), getRevision());
    }
}