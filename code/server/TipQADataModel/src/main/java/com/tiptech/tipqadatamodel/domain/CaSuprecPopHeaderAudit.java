// LINT_TAG 6E80B21E518256836FF9A05D86928559868B11A18569C3A971F3CCB5E00E27D7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author mwi
 */
@Entity
@Table(name = "CA_SUPREC_POP_HEADER_AUDIT")
public class CaSuprecPopHeaderAudit extends DomainBase {
    
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "CA_SUPREC_POP_HEADER_AUDIT_PK")
    private long caSuprecPopHeaderAuditPk;
    @Column(name = "CA_SUPREC_POP_HEADER_PK")
    private Long caSuprecPopHeaderPk;
    @Column(name = "CASN", nullable = false)
    private long casn;
    @Column(name = "CANUMBER", length = 10)
    private String canumber;
    @Column(name = "CA_LETTER", nullable = false, length = 2)
    private String caLetter;
    @Column(name = "CA_LETTER_ORD")
    private Long caLetterOrd;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "REVISION", nullable = false)
    private long revision;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;
    @Column(name = "TOTAL_COST_INCURRED")
    private BigDecimal totalCostIncurred;
    @Column(name = "TOTAL_COST_RECOVERED")
    private BigDecimal totalCostRecovered;
    @Column(name = "RECOVERY_PCT")
    private BigDecimal recoveryPct;
    @Column(name = "SUMMARY_MTSN")
    private Long summaryMtsn;
    @Column(name = "SUMMARY_ATTACHMENT_GRP")
    private Long summaryAttachmentGrp;
    @Column(name = "SUPPLIER", length = 30)
    private String supplier;
    @Column(name = "SITE_CODE", length = 15)
    private String siteCode;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    @Column(name = "DATE_COMPLETED", length = 7)
    private Date dateCompleted;
    @Column(name = "TOTAL_LABOR")
    private BigDecimal totalLabor;
    @Column(name = "TOTAL_LABOR_COST")
    private BigDecimal totalLaborCost;
    @Column(name = "TOTAL_OTHER")
    private BigDecimal totalOther;
    @Column(name = "TOTAL_MATERIAL")
    private BigDecimal totalMaterial;

    public CaSuprecPopHeaderAudit() {
    }

    public long getCaSuprecPopHeaderAuditPk() {
        return caSuprecPopHeaderAuditPk;
    }

    public void setCaSuprecPopHeaderAuditPk(long caSuprecPopHeaderAuditPk) {
        this.caSuprecPopHeaderAuditPk = caSuprecPopHeaderAuditPk;
    }
   
    public Long getCaSuprecPopHeaderPk() {
        return this.caSuprecPopHeaderPk;
    }
    
    public void setCaSuprecPopHeaderPk(Long caSuprecPopHeaderPk) {
        this.caSuprecPopHeaderPk = caSuprecPopHeaderPk;
    }
    public long getCasn() {
        return this.casn;
    }
    
    public void setCasn(long casn) {
        this.casn = casn;
    }
    public String getCanumber() {
        return this.canumber;
    }
    
    public void setCanumber(String canumber) {
        this.canumber = canumber;
    }
    public String getCaLetter() {
        return this.caLetter;
    }
    
    public void setCaLetter(String caLetter) {
        this.caLetter = caLetter;
    }
    public Long getCaLetterOrd() {
        return this.caLetterOrd;
    }
    
    public void setCaLetterOrd(Long caLetterOrd) {
        this.caLetterOrd = caLetterOrd;
    }
    public String getBusinessUnit() {
        return this.businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    public long getRevision() {
        return this.revision;
    }
    
    public void setRevision(long revision) {
        this.revision = revision;
    }
    public String getWhoModified() {
        return this.whoModified;
    }
    
    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }
    public Date getDateModified() {
        return this.dateModified;
    }
    
    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }
    public BigDecimal getTotalCostIncurred() {
        return this.totalCostIncurred;
    }
    
    public void setTotalCostIncurred(BigDecimal totalCostIncurred) {
        this.totalCostIncurred = totalCostIncurred;
    }
    public BigDecimal getTotalCostRecovered() {
        return this.totalCostRecovered;
    }
    
    public void setTotalCostRecovered(BigDecimal totalCostRecovered) {
        this.totalCostRecovered = totalCostRecovered;
    }
    public BigDecimal getRecoveryPct() {
        return this.recoveryPct;
    }
    
    public void setRecoveryPct(BigDecimal recoveryPct) {
        this.recoveryPct = recoveryPct;
    }
    public Long getSummaryMtsn() {
        return this.summaryMtsn;
    }
    
    public void setSummaryMtsn(Long summaryMtsn) {
        this.summaryMtsn = summaryMtsn;
    }
    public Long getSummaryAttachmentGrp() {
        return this.summaryAttachmentGrp;
    }
    
    public void setSummaryAttachmentGrp(Long summaryAttachmentGrp) {
        this.summaryAttachmentGrp = summaryAttachmentGrp;
    }
    public String getSupplier() {
        return this.supplier;
    }
    
    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }
    public String getSiteCode() {
        return this.siteCode;
    }
    
    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }
    public Date getDateCompleted() {
        return this.dateCompleted;
    }
    
    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }
    public BigDecimal getTotalLabor() {
        return this.totalLabor;
    }
    
    public void setTotalLabor(BigDecimal totalLabor) {
        this.totalLabor = totalLabor;
    }
    public BigDecimal getTotalLaborCost() {
        return this.totalLaborCost;
    }
    
    public void setTotalLaborCost(BigDecimal totalLaborCost) {
        this.totalLaborCost = totalLaborCost;
    }
    public BigDecimal getTotalOther() {
        return this.totalOther;
    }
    
    public void setTotalOther(BigDecimal totalOther) {
        this.totalOther = totalOther;
    }
    public BigDecimal getTotalMaterial() {
        return this.totalMaterial;
    }
    
    public void setTotalMaterial(BigDecimal totalMaterial) {
        this.totalMaterial = totalMaterial;
    }
    
}