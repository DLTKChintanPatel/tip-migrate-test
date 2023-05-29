package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

public class SrVendorRateQicId implements Serializable {
    private String supplierNumber;
    private String siteCode;
    private String qicCode;
    private String businessUnit;
    private long ratingMonth;
    private long ratingYear;

    public SrVendorRateQicId() {
    }

    public String getSupplierNumber() {
        return supplierNumber;
    }

    public void setSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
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

    public long getRatingMonth() {
        return ratingMonth;
    }

    public void setRatingMonth(long ratingMonth) {
        this.ratingMonth = ratingMonth;
    }

    public long getRatingYear() {
        return ratingYear;
    }

    public void setRatingYear(long ratingYear) {
        this.ratingYear = ratingYear;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof SrVendorRateQicId that)) return false;
        return getRatingMonth() == that.getRatingMonth() && getRatingYear() == that.getRatingYear() && getSupplierNumber().equals(that.getSupplierNumber()) && getSiteCode().equals(that.getSiteCode()) && getQicCode().equals(that.getQicCode()) && getBusinessUnit().equals(that.getBusinessUnit());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getSupplierNumber(), getSiteCode(), getQicCode(), getBusinessUnit(), getRatingMonth(), getRatingYear());
    }
}
