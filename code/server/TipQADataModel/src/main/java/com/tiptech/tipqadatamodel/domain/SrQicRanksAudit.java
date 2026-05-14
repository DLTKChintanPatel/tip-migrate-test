// LINT_TAG F7D464761F973C440AF1EA2B889B9D8A7D174A13C8B54D0C3AC8954ED96A163F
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

/**
 *
 * @author cbp
 */
@Entity
@Table(name = "SR_QIC_RANKS_AUDIT")
public class SrQicRanksAudit extends DomainBase{
    @EmbeddedId
    private SrQicRanksAuditId srQicRanksAuditId;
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
    @Transient
    private long revision;
    
    //Non DB field
    @Transient
    private String commentText;
    @Transient
    private boolean commentsRevised;

    public SrQicRanksAudit() {
        this.srQicRanksAuditId = new SrQicRanksAuditId();
    }
    
    public SrQicRanksAudit(String supplierNumber, String qicCode, long qicWeight, long rank, String businessUnit, String srCategory, String siteCode, BigDecimal score, String revisedBy, Date dateRevised, long revision) {
        this.srQicRanksAuditId = new SrQicRanksAuditId(businessUnit, srCategory, supplierNumber, qicCode, siteCode, revision);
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

    public SrQicRanksAuditId getSrQicRanksAuditId() {
        return srQicRanksAuditId;
    }

    public void setSrQicRanksAuditId(SrQicRanksAuditId srQicRanksAuditId) {
        this.srQicRanksAuditId = srQicRanksAuditId;
        this.setBusinessUnit(srQicRanksAuditId.getBusinessUnit());
        this.setSrCategory(srQicRanksAuditId.getSrCategory());
        this.setSupplierNumber(srQicRanksAuditId.getSupplierNumber());
        this.setQicCode(srQicRanksAuditId.getQicCode());
        this.setSiteCode(srQicRanksAuditId.getSiteCode());
        this.setRevision(srQicRanksAuditId.getRevision());
    }

    public String getSupplierNumber() {
        return supplierNumber;
    }

    public void setSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
        this.srQicRanksAuditId.setSupplierNumber(supplierNumber);
    }

    public String getQicCode() {
        return qicCode;
    }

    public void setQicCode(String qicCode) {
        this.qicCode = qicCode;
        this.srQicRanksAuditId.setQicCode(qicCode);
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
        this.srQicRanksAuditId.setBusinessUnit(businessUnit);
    }

    public String getSrCategory() {
        return srCategory;
    }

    public void setSrCategory(String srCategory) {
        this.srCategory = srCategory;
        this.srQicRanksAuditId.setSrCategory(srCategory);
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
        this.srQicRanksAuditId.setSiteCode(siteCode);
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
        this.srQicRanksAuditId.setRevision(revision);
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
}