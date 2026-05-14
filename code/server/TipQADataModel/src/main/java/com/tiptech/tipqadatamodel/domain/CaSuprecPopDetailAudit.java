// LINT_TAG 5BD3738C7359DDA4B7CFA5755CD2D47F33B15870A361057AEDD7F86F13646377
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
@Table(name = "CA_SUPREC_POP_DETAIL_AUDIT")
public class CaSuprecPopDetailAudit extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "CA_SUPREC_POP_DETAIL_AUDIT_PK")
    private long caSuprecPopDetailAuditPk;
    @Column(name = "CA_SUPREC_POP_DETAIL_PK")
    private Long caSuprecPopDetailPk;
    @Column(name = "POPUP_ID", nullable = false)
    private long popupId;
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
    @Column(name = "SUPPLIER", length = 30)
    private String supplier;
    @Column(name = "SITE_CODE", length = 15)
    private String siteCode;
    @Column(name = "REFERENCE_DOCUMENT", length = 50)
    private String referenceDocument;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    @Column(name = "DATE_ADDED", length = 7)
    private Date dateAdded;
    @Column(name = "DOCUMENT_TYPE", length = 10)
    private String documentType;
    @Column(name = "DESCRIPTION", length = 40)
    private String description;
    @Column(name = "ENTERED_BY", length = 8)
    private String enteredBy;
    @Column(name = "LABOR_HOURS")
    private BigDecimal laborHours;
    @Column(name = "LABOR_RATE")
    private BigDecimal laborRate;
    @Column(name = "LABOR_COST")
    private BigDecimal laborCost;
    @Column(name = "OTHER_COST")
    private BigDecimal otherCost;
    @Column(name = "MATERIAL_COST")
    private BigDecimal materialCost;
    @Column(name = "TOTAL_COST")
    private BigDecimal totalCost;
    @Column(name = "RECOVERY_STATUS", nullable = false, length = 1)
    private String recoveryStatus;
    @Column(name = "PROCESSED_BY", length = 8)
    private String processedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    @Column(name = "DATE_PROCESSED", length = 7)
    private Date dateProcessed;
    @Column(name = "ITEM_MTSN")
    private Long itemMtsn;
    @Column(name = "ITEM_ATTACHMENT_GRP")
    private Long itemAttachmentGrp;
    @Column(name = "RECOVERED_AMOUNT")
    private BigDecimal recoveredAmount;
    
    public CaSuprecPopDetailAudit() {
    }

    public long getCaSuprecPopDetailAuditPk() {
        return caSuprecPopDetailAuditPk;
    }

    public void setCaSuprecPopDetailAuditPk(long caSuprecPopDetailAuditPk) {
        this.caSuprecPopDetailAuditPk = caSuprecPopDetailAuditPk;
    }

    public Long getCaSuprecPopDetailPk() {
        return caSuprecPopDetailPk;
    }

    public void setCaSuprecPopDetailPk(Long caSuprecPopDetailPk) {
        this.caSuprecPopDetailPk = caSuprecPopDetailPk;
    }

    public long getPopupId() {
        return popupId;
    }

    public void setPopupId(long popupId) {
        this.popupId = popupId;
    }

    public long getCasn() {
        return casn;
    }

    public void setCasn(long casn) {
        this.casn = casn;
    }

    public String getCanumber() {
        return canumber;
    }

    public void setCanumber(String canumber) {
        this.canumber = canumber;
    }

    public String getCaLetter() {
        return caLetter;
    }

    public void setCaLetter(String caLetter) {
        this.caLetter = caLetter;
    }

    public Long getCaLetterOrd() {
        return caLetterOrd;
    }

    public void setCaLetterOrd(Long caLetterOrd) {
        this.caLetterOrd = caLetterOrd;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getReferenceDocument() {
        return referenceDocument;
    }

    public void setReferenceDocument(String referenceDocument) {
        this.referenceDocument = referenceDocument;
    }

    public Date getDateAdded() {
        return dateAdded;
    }

    public void setDateAdded(Date dateAdded) {
        this.dateAdded = dateAdded;
    }

    public String getDocumentType() {
        return documentType;
    }

    public void setDocumentType(String documentType) {
        this.documentType = documentType;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getEnteredBy() {
        return enteredBy;
    }

    public void setEnteredBy(String enteredBy) {
        this.enteredBy = enteredBy;
    }

    public BigDecimal getLaborHours() {
        return laborHours;
    }

    public void setLaborHours(BigDecimal laborHours) {
        this.laborHours = laborHours;
    }

    public BigDecimal getLaborRate() {
        return laborRate;
    }

    public void setLaborRate(BigDecimal laborRate) {
        this.laborRate = laborRate;
    }

    public BigDecimal getLaborCost() {
        return laborCost;
    }

    public void setLaborCost(BigDecimal laborCost) {
        this.laborCost = laborCost;
    }

    public BigDecimal getOtherCost() {
        return otherCost;
    }

    public void setOtherCost(BigDecimal otherCost) {
        this.otherCost = otherCost;
    }

    public BigDecimal getMaterialCost() {
        return materialCost;
    }

    public void setMaterialCost(BigDecimal materialCost) {
        this.materialCost = materialCost;
    }

    public BigDecimal getTotalCost() {
        return totalCost;
    }

    public void setTotalCost(BigDecimal totalCost) {
        this.totalCost = totalCost;
    }

    public String getRecoveryStatus() {
        return recoveryStatus;
    }

    public void setRecoveryStatus(String recoveryStatus) {
        this.recoveryStatus = recoveryStatus;
    }

    public String getProcessedBy() {
        return processedBy;
    }

    public void setProcessedBy(String processedBy) {
        this.processedBy = processedBy;
    }

    public Date getDateProcessed() {
        return dateProcessed;
    }

    public void setDateProcessed(Date dateProcessed) {
        this.dateProcessed = dateProcessed;
    }

    public Long getItemMtsn() {
        return itemMtsn;
    }

    public void setItemMtsn(Long itemMtsn) {
        this.itemMtsn = itemMtsn;
    }

    public Long getItemAttachmentGrp() {
        return itemAttachmentGrp;
    }

    public void setItemAttachmentGrp(Long itemAttachmentGrp) {
        this.itemAttachmentGrp = itemAttachmentGrp;
    }

    public BigDecimal getRecoveredAmount() {
        return recoveredAmount;
    }

    public void setRecoveredAmount(BigDecimal recoveredAmount) {
        this.recoveredAmount = recoveredAmount;
    }
    
}