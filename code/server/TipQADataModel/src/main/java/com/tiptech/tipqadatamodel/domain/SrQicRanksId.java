package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

public class SrQicRanksId implements Serializable {
    private String supplierNumber;
    private String qicCode;
    private String businessUnit;
    private String srCategory;
    private String siteCode;

    public SrQicRanksId() {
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

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof SrQicRanksId that)) return false;
        return getSupplierNumber().equals(that.getSupplierNumber()) && getQicCode().equals(that.getQicCode()) && getBusinessUnit().equals(that.getBusinessUnit()) && getSrCategory().equals(that.getSrCategory()) && getSiteCode().equals(that.getSiteCode());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getSupplierNumber(), getQicCode(), getBusinessUnit(), getSrCategory(), getSiteCode());
    }
}
