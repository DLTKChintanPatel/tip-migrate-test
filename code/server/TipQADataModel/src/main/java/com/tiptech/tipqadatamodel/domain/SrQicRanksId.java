package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class SrQicRanksId implements Serializable {
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "QIC_CODE", nullable = false, length = 10)
    private String qicCode;
    @Column(name = "SITE_CODE", nullable = false, length = 15)
    private String siteCode;
    @Column(name = "SR_CATEGORY", nullable = false, length = 30)
    private String srCategory;
    @Column(name = "SUPPLIER_NUMBER", nullable = false, length = 30)
    private String supplierNumber;

    public SrQicRanksId() {
    }

    public SrQicRanksId(String businessUnit, String qicCode, String siteCode, String srCategory, String supplierNumber) {
        this.businessUnit = businessUnit;
        this.qicCode = qicCode;
        this.siteCode = siteCode;
        this.srCategory = srCategory;
        this.supplierNumber = supplierNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof SrQicRanksId that)) return false;
        return Objects.equals(getBusinessUnit(), that.getBusinessUnit()) && Objects.equals(getQicCode(), that.getQicCode()) && Objects.equals(getSiteCode(), that.getSiteCode()) && Objects.equals(getSrCategory(), that.getSrCategory()) && Objects.equals(getSupplierNumber(), that.getSupplierNumber());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getBusinessUnit(), getQicCode(), getSiteCode(), getSrCategory(), getSupplierNumber());
    }
}