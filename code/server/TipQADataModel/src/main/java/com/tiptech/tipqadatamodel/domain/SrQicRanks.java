// LINT_TAG 1E9D086FC8BB11B55264140664676988B1ED06B981DBC337E23867746387B753
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "SR_QIC_RANKS")
public class SrQicRanks extends DomainBase {
    @EmbeddedId
    private SrQicRanksId srQicRanksId;
    @Transient
    private String supplierNumber;
    @Transient
    private String qicCode;
    @Column(name = "QIC_WEIGHT", nullable = false)
    private long qicWeight;
    @Column(name = "QIC_RANK", nullable = false)
    private long rank;
    @Transient
    private String businessUnit;
    @Transient
    private String srCategory;
    @Transient
    private String siteCode;
    @Transient
    private BigDecimal score;
    @Column(name = "ATTACHMENT_GRP", nullable = false)
    private long attachmentGrp;
    @Column(name = "COMMENTS_MTSN")
    private Long commentsMtsn;
    @Column(name = "REVISED_BY", length = 20)
    private String revisedBy;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "DATE_REVISED")
    private Date dateRevised;
    @Column(name = "REVISION", nullable = false)
    private long revision;
    
    
    //Non DB field
    @Transient
    private String commentText;
    @Transient
    private boolean commentsRevised;

    public SrQicRanks() {
        this.srQicRanksId = new SrQicRanksId();
        this.revision = 1;
    }

    public SrQicRanks(String supplierNumber, String qicCode, long qicWeight, long rank, String businessUnit, String srCategory, String siteCode, BigDecimal score, String revisedBy, Date dateRevised, long revision) {
        this.srQicRanksId = new SrQicRanksId(businessUnit, qicCode, siteCode, srCategory, supplierNumber);
        this.supplierNumber = supplierNumber;
        this.qicCode = qicCode;
        this.qicWeight = qicWeight;
        this.rank = rank;
        this.businessUnit = businessUnit;
        this.srCategory = srCategory;
        this.siteCode = siteCode;
        this.score = score;
        this.revisedBy = revisedBy;
        this.dateRevised = dateRevised;
        this.revision = revision;
    }

    public SrQicRanksId getSrQicRanksId() {
        return srQicRanksId;
    }

    public void setSrQicRanksId(SrQicRanksId srQicRanksId) {
        this.srQicRanksId = srQicRanksId;
        this.setBusinessUnit(srQicRanksId.getBusinessUnit());
        this.setQicCode(srQicRanksId.getQicCode());
        this.setSiteCode(srQicRanksId.getSiteCode());
        this.setSrCategory(srQicRanksId.getSrCategory());
        this.setSupplierNumber(srQicRanksId.getSupplierNumber());
    }

    public String getSupplierNumber() {
        return supplierNumber;
    }

    public void setSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
        this.srQicRanksId.setSupplierNumber(supplierNumber);
    }

    public String getQicCode() {
        return qicCode;
    }

    public void setQicCode(String qicCode) {
        this.qicCode = qicCode;
        this.srQicRanksId.setQicCode(qicCode);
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
        this.srQicRanksId.setBusinessUnit(businessUnit);
    }

    public String getSrCategory() {
        return srCategory;
    }

    public void setSrCategory(String srCategory) {
        this.srCategory = srCategory;
        this.srQicRanksId.setSrCategory(srCategory);
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
        this.srQicRanksId.setSiteCode(siteCode);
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

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getCommentText() {
        return commentText;
    }

    public void setCommentText(String commentText) {
        this.commentText = commentText;
    }

    public boolean isCommentsRevised() {
        return commentsRevised;
    }

    public void setCommentsRevised(boolean commentsRevised) {
        this.commentsRevised = commentsRevised;
    }

    @Override
    public String toString() {
        return "SrQicRanks{" + "supplierNumber=" + supplierNumber + ", qicCode=" + qicCode + ", qicWeight=" + qicWeight + ", rank=" + rank + ", businessUnit=" + businessUnit + ", srCategory=" + srCategory + ", siteCode=" + siteCode + ", score=" + score + ", attachmentGrp=" + attachmentGrp + ", commentsMtsn=" + commentsMtsn + '}';
    }

    
}