/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;

/**
 *
 * @author mwi
 */

public class SrVendorRateQic implements java.io.Serializable {
    private String supplierNumber;
    private String qicCode;
    private long qicWeight;
    private long qicRank;
    private String businessUnit;
    private String srCategory;
    private BigDecimal qicScore;
    private long ratingMonth;
    private long ratingYear;
    
    public SrVendorRateQic(){} 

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
    }

    public String getSrCategory() {
        return srCategory;
    }

    public void setSrCategory(String srCategory) {
        this.srCategory = srCategory;
    }

    public BigDecimal getQicScore() {
        return qicScore;
    }

    public void setQicScore(BigDecimal qicScore) {
        this.qicScore = qicScore;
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
    
    
}
