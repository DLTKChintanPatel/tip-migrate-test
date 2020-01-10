// LINT_TAG B1FC7968FF239D1D70B791A6890F238C089B3B2B87DAA69722CEBA689001AC84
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
    private long attachmentGrp;
    private Long commentsMtsn;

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

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public Long getCommentsMtsn() {
        return commentsMtsn;
    }

    public void setCommentsMtsn(Long commentsMtsn) {
        this.commentsMtsn = commentsMtsn;
    }

    @Override
    public String toString() {
        return "SrQicRanks{" + "supplierNumber=" + supplierNumber + ", qicCode=" + qicCode + ", qicWeight=" + qicWeight + ", rank=" + rank + ", businessUnit=" + businessUnit + ", srCategory=" + srCategory + ", siteCode=" + siteCode + ", score=" + score + ", attachmentGrp=" + attachmentGrp + ", commentsMtsn=" + commentsMtsn + '}';
    }

    
}
