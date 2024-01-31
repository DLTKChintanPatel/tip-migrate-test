// LINT_TAG 985EA48AD533DB229A5A04E59421DC05517588AEEC473D8F24F7D39F1A65ED59
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author mwi
 */
public class CaSuprecPopDetailDTO {
    
    private long caSuprecPopDetailPk;
    private long popupId;
    private long casn;
    private String canumber;
    private String caLetter;
    private Long caLetterOrd;
    private String businessUnit;
    private long revision;
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private String supplier;
    private String siteCode;
    private String referenceDocument;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateAdded;
    private String documentType;
    private String description;
    private String enteredBy;
    private BigDecimal laborHours;
    private BigDecimal laborRate;
    private BigDecimal laborCost;
    private BigDecimal otherCost;
    private BigDecimal materialCost;
    private BigDecimal totalCost;
    private String recoveryStatus;
    private String processedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateProcessed;
    private Long itemMtsn;
    private Long itemAttachmentGrp;
    private BigDecimal recoveredAmount;
    private String enteredByName;

    public long getCaSuprecPopDetailPk() {
        return caSuprecPopDetailPk;
    }

    public void setCaSuprecPopDetailPk(long caSuprecPopDetailPk) {
        this.caSuprecPopDetailPk = caSuprecPopDetailPk;
    }
    
    public long getPopupId() {
        return this.popupId;
    }
    
    public void setPopupId(long popupId) {
        this.popupId = popupId;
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
    public String getReferenceDocument() {
        return this.referenceDocument;
    }
    
    public void setReferenceDocument(String referenceDocument) {
        this.referenceDocument = referenceDocument;
    }
    public Date getDateAdded() {
        return this.dateAdded;
    }
    
    public void setDateAdded(Date dateAdded) {
        this.dateAdded = dateAdded;
    }
    public String getDocumentType() {
        return this.documentType;
    }
    
    public void setDocumentType(String documentType) {
        this.documentType = documentType;
    }
    public String getDescription() {
        return this.description;
    }
    
    public void setDescription(String description) {
        this.description = description;
    }
    public String getEnteredBy() {
        return this.enteredBy;
    }
    
    public void setEnteredBy(String enteredBy) {
        this.enteredBy = enteredBy;
    }
    public BigDecimal getLaborHours() {
        return this.laborHours;
    }
    
    public void setLaborHours(BigDecimal laborHours) {
        this.laborHours = laborHours;
    }
    public BigDecimal getLaborRate() {
        return this.laborRate;
    }
    
    public void setLaborRate(BigDecimal laborRate) {
        this.laborRate = laborRate;
    }
    public BigDecimal getLaborCost() {
        return this.laborCost;
    }
    
    public void setLaborCost(BigDecimal laborCost) {
        this.laborCost = laborCost;
    }
    public BigDecimal getOtherCost() {
        return this.otherCost;
    }
    
    public void setOtherCost(BigDecimal otherCost) {
        this.otherCost = otherCost;
    }
    public BigDecimal getMaterialCost() {
        return this.materialCost;
    }
    
    public void setMaterialCost(BigDecimal materialCost) {
        this.materialCost = materialCost;
    }
    public BigDecimal getTotalCost() {
        return this.totalCost;
    }
    
    public void setTotalCost(BigDecimal totalCost) {
        this.totalCost = totalCost;
    }
    public String getRecoveryStatus() {
        return this.recoveryStatus;
    }
    
    public void setRecoveryStatus(String recoveryStatus) {
        this.recoveryStatus = recoveryStatus;
    }
    public String getProcessedBy() {
        return this.processedBy;
    }
    
    public void setProcessedBy(String processedBy) {
        this.processedBy = processedBy;
    }
    public Date getDateProcessed() {
        return this.dateProcessed;
    }
    
    public void setDateProcessed(Date dateProcessed) {
        this.dateProcessed = dateProcessed;
    }
    public Long getItemMtsn() {
        return this.itemMtsn;
    }
    
    public void setItemMtsn(Long itemMtsn) {
        this.itemMtsn = itemMtsn;
    }
    public Long getItemAttachmentGrp() {
        return this.itemAttachmentGrp;
    }
    
    public void setItemAttachmentGrp(Long itemAttachmentGrp) {
        this.itemAttachmentGrp = itemAttachmentGrp;
    }
    public BigDecimal getRecoveredAmount() {
        return this.recoveredAmount;
    }
    
    public void setRecoveredAmount(BigDecimal recoveredAmount) {
        this.recoveredAmount = recoveredAmount;
    }

    public String getEnteredByName() {
        return enteredByName;
    }

    public void setEnteredByName(String enteredByName) {
        this.enteredByName = enteredByName;
    }
    
}
