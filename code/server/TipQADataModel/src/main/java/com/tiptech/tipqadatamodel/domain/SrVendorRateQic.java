// LINT_TAG E3D13AB7604452FD449A434FAAB6A8AE7CA2E23B0E3144FDEFFF9AC750B79FFA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author mwi
 */

@Entity
@Table(name = "SR_VENDOR_RATE_QIC")
public class SrVendorRateQic extends DomainBase {
    @EmbeddedId
    private SrVendorRateQicId srVendorRateQicId;
    @Transient
    private String supplierNumber;
    @Transient
    private String siteCode;
    @Transient
    private String qicCode;
    @Column(name = "QIC_WEIGHT", nullable = false)
    private long qicWeight;
    @Column(name = "QIC_RANK", nullable = false)
    private long qicRank;
    @Transient
    private String businessUnit;
    @Column(name = "SR_CATEGORY", nullable = false, length = 30)
    private String srCategory;
    @Transient
    private long ratingMonth;
    @Transient
    private long ratingYear;
    
    public SrVendorRateQic(){
        this.srVendorRateQicId = new SrVendorRateQicId();
    }

    public String getSupplierNumber() {
        return supplierNumber;
    }

    public void setSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
        this.srVendorRateQicId.setSupplierNumber(supplierNumber);
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
        this.srVendorRateQicId.setSiteCode(siteCode);
    }

    public String getQicCode() {
        return qicCode;
    }

    public void setQicCode(String qicCode) {
        this.qicCode = qicCode;
        this.srVendorRateQicId.setQicCode(qicCode);
    }

    public long getQicWeight() {
        return qicWeight;
    }

    public void setQicWeight(long qicWeight) {
        this.qicWeight = qicWeight;
    }

    public long getQicRank() {
        return qicRank;
    }

    public void setQicRank(long qicRank) {
        this.qicRank = qicRank;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
        this.srVendorRateQicId.setBusinessUnit(businessUnit);
    }

    public String getSrCategory() {
        return srCategory;
    }

    public void setSrCategory(String srCategory) {
        this.srCategory = srCategory;
    }

    public long getRatingMonth() {
        return ratingMonth;
    }

    public void setRatingMonth(long ratingMonth) {
        this.ratingMonth = ratingMonth;
        this.srVendorRateQicId.setRatingMonth(ratingMonth);
    }

    public long getRatingYear() {
        return ratingYear;
    }

    public void setRatingYear(long ratingYear) {
        this.ratingYear = ratingYear;
        this.srVendorRateQicId.setRatingYear(ratingYear);
    }
    
    public BigDecimal getQicScore() {
        // Formula per: 
        //   U:\RoadToWeb\Supplier Management\Requirements\Issue 32140 Supplier Management Qualitiative Measure Example.xlsx		
        return BigDecimal.valueOf(qicWeight)
                .divide(BigDecimal.valueOf(100), 2, BigDecimal.ROUND_HALF_UP)
                .multiply(BigDecimal.valueOf(qicRank));
    }

    @Override
    public String toString() {
        return "SrVendorRateQic{" + "supplierNumber=" + supplierNumber + ", siteCode=" + siteCode + ", qicCode=" + qicCode + ", qicWeight=" + qicWeight + ", qicRank=" + qicRank + ", businessUnit=" + businessUnit + ", srCategory=" + srCategory + ", ratingMonth=" + ratingMonth + ", ratingYear=" + ratingYear + '}';
    }

    public SrVendorRateQicId getSrVendorRateQicId() {
        return srVendorRateQicId;
    }

    public void setSrVendorRateQicId(SrVendorRateQicId srVendorRateQicId) {
        this.srVendorRateQicId = srVendorRateQicId;
        this.supplierNumber = this.srVendorRateQicId.getSupplierNumber();
        this.siteCode = this.srVendorRateQicId.getSiteCode();
        this.qicCode = this.srVendorRateQicId.getQicCode();
        this.businessUnit = this.srVendorRateQicId.getBusinessUnit();
        this.ratingMonth = this.srVendorRateQicId.getRatingMonth();
        this.ratingYear = this.srVendorRateQicId.getRatingYear();
    }
}