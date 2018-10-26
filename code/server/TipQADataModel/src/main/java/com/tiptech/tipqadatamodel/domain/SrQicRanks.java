// LINT_TAG EC1BF65283BF812FB3C2A0E8D757F926C72C98817B4012FA769822145F99F398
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
