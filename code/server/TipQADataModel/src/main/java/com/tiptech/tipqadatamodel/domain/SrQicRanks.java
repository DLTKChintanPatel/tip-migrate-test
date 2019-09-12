// LINT_TAG 1888E9EAFCC499CA9784A9F4A9B5F2E454D3FF4C69D0D0561C8060DBB7CBB218
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;


public class SrQicRanks extends DomainBase {
    private String supplierNumber;
    private String qicCode;
    private long qicWeight;
    private long rank;
    private String businessUnit;
    private String srCategory;
    private String siteCode;
    private BigDecimal score;

    public SrQicRanks() {
    }

    public SrQicRanks(String supplierNumber, String qicCode, long qicWeight, long rank, String businessUnit, String srCategory, String siteCode, BigDecimal score) {
        this.supplierNumber = supplierNumber;
        this.qicCode = qicCode;
        this.qicWeight = qicWeight;
        this.rank = rank;
        this.businessUnit = businessUnit;
        this.srCategory = srCategory;
        this.siteCode = siteCode;
        this.score = score;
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

    public long getQicWeight() {
        return qicWeight;
    }

    public void setQicWeight(long qicWeight) {
        this.qicWeight = qicWeight;
    }

    public long getRank() {
        return rank;
    }

    public void setRank(long rank) {
        this.rank = rank;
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

    public BigDecimal getScore() {
        return score;
    }

    public void setScore(BigDecimal score) {
        this.score = score;
    }
    
    
    
}
