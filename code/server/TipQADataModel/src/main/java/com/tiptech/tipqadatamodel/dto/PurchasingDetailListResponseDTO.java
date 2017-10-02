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
import java.math.BigDecimal;
import java.util.Date;
import static java.util.Objects.isNull;

/**
 * author: mwi
 */

public class PurchasingDetailListResponseDTO extends BaseDTO {
    private String businessUnit;
    private String poNumber;
    private long poLine;
    private String partNumber; 
    private String partRevision;
    private String supplier;
    private String poLineStatus;
    private String inspRequired;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateProcessed;
    private String rStatus;
    private String routeCode;
    private long purchaseNotesMtsn;
    private long attachmentGrp;
    private String purchaseType;
    private String contractHeader;
    private long contractLineItem;
    private String planningStatus;
    private String priorityRating;
    private long purchaseHeaderNotesMtsn;
    private long revision;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private String whoModified;
    private String siteCode;
    private String transactionStatus;
    private String altPartNumber;
    private String mfgPartNumber;
    private String supplierPartNumber;
    private long releaseNumber;
    private long shipmentNumber;
    private long orderQuantity;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateScheduled;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateMrpNeeded;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateOrginallyPromised;
    private String commodityCode;
    private String partGroup;
    private String partCriticalityCode;
    private String partFamily;
    private String partDescription;
    private String supplierName;
    private String hostOrganization;
    private long riPoLineItemPk;
    
    public PurchasingDetailListResponseDTO(){};
    
    public PurchasingDetailListResponseDTO(Object[] queryResult){
        this.businessUnit = (String)queryResult[0];
        this.poNumber = (String)queryResult[1];
        if (!isNull(queryResult[2])) {
            long line = ((BigDecimal)queryResult[2]).longValue();
            this.poLine = line;
        }
        this.partNumber = (String)queryResult[3]; 
        this.partRevision = (String)queryResult[4];
        this.supplier = (String)queryResult[5];
        this.poLineStatus = (String)queryResult[6];
        this.inspRequired = (String)queryResult[7];
        this.dateProcessed = (Date)queryResult[8];
        this.rStatus = (String)queryResult[9];
        this.routeCode = (String)queryResult[10];
        if (!isNull(queryResult[11])) {
            long mtsn = ((BigDecimal)queryResult[11]).longValue();
            this.purchaseNotesMtsn = mtsn;
        }
        if (!isNull(queryResult[12])) {
            long aGrp = ((BigDecimal)queryResult[12]).longValue();
            this.attachmentGrp = aGrp;
        }
        this.purchaseType = (String)queryResult[13];
        this.contractHeader = (String)queryResult[14];
        if (!isNull(queryResult[15])) {
            long lineItem = ((BigDecimal)queryResult[15]).longValue();
            this.contractLineItem = lineItem;
        }
        this.planningStatus = (String)queryResult[16];
        this.priorityRating = (String)queryResult[17];
        if (!isNull(queryResult[18])) {
            long mtsn = ((BigDecimal)queryResult[18]).longValue();
            this.purchaseHeaderNotesMtsn = mtsn;
        }
        if (!isNull(queryResult[19])) {
            long rev = ((BigDecimal)queryResult[19]).longValue();
            this.revision = rev;
        }
        this.dateModified = (Date)queryResult[20];
        this.whoModified = (String)queryResult[21];
        this.siteCode = (String)queryResult[22];
        this.transactionStatus = (String)queryResult[23];
        this.altPartNumber = (String)queryResult[24];
        this.mfgPartNumber = (String)queryResult[25];
        this.supplierPartNumber = (String)queryResult[26];
        if (!isNull(queryResult[27])) {
            long relNum = ((BigDecimal)queryResult[27]).longValue();
            this.releaseNumber = relNum;
        }
        if (!isNull(queryResult[28])) {
            long num = ((BigDecimal)queryResult[28]).longValue();
            this.shipmentNumber = num;
        }
        if (!isNull(queryResult[29])) {
            long qty = ((BigDecimal)queryResult[29]).longValue();
            this.orderQuantity = qty;
        }
        this.dateScheduled = (Date)queryResult[30];
        this.dateMrpNeeded = (Date)queryResult[31];
        this.dateOrginallyPromised = (Date)queryResult[32];
        this.commodityCode = (String)queryResult[33];
        this.partGroup = (String)queryResult[34];
        this.partCriticalityCode = (String)queryResult[35];
        this.partFamily = (String)queryResult[36];
        this.partDescription = (String)queryResult[37];
        this.supplierName = (String)queryResult[38];
        this.hostOrganization = (String)queryResult[39];
        if (!isNull(queryResult[40])) {
            long pkNum = ((BigDecimal)queryResult[40]).longValue();
            this.riPoLineItemPk = pkNum;
        }
    }

    
    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public long getPoLine() {
        return poLine;
    }

    public void setPoLine(long poLine) {
        this.poLine = poLine;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getAltPartNumber() {
        return altPartNumber;
    }

    public void setAltPartNumber(String altPartNumber) {
        this.altPartNumber = altPartNumber;
    }

    public String getMfgPartNumber() {
        return mfgPartNumber;
    }

    public void setMfgPartNumber(String mfgPartNumber) {
        this.mfgPartNumber = mfgPartNumber;
    }

    public String getSupplierPartNumber() {
        return supplierPartNumber;
    }

    public void setSupplierPartNumber(String supplierPartNumber) {
        this.supplierPartNumber = supplierPartNumber;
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

    public String getPartFamily() {
        return partFamily;
    }

    public void setPartFamily(String partFamily) {
        this.partFamily = partFamily;
    }

    public String getPartCriticalityCode() {
        return partCriticalityCode;
    }

    public void setPartCriticalityCode(String partCriticalityCode) {
        this.partCriticalityCode = partCriticalityCode;
    }

    public String getCommodityCode() {
        return commodityCode;
    }

    public void setCommodityCode(String commodityCode) {
        this.commodityCode = commodityCode;
    }

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }

    public String getRouteCode() {
        return routeCode;
    }

    public void setRouteCode(String routeCode) {
        this.routeCode = routeCode;
    }

    public Date getDateOrginallyPromised() {
        return dateOrginallyPromised;
    }

    public void setDateOrginallyPromised(Date dateOrginallyPromised) {
        this.dateOrginallyPromised = dateOrginallyPromised;
    }

    public Date getDateProcessed() {
        return dateProcessed;
    }

    public void setDateProcessed(Date dateProcessed) {
        this.dateProcessed = dateProcessed;
    }

    public String getPoLineStatus() {
        return poLineStatus;
    }

    public void setPoLineStatus(String poLineStatus) {
        this.poLineStatus = poLineStatus;
    }

    public String getInspRequired() {
        return inspRequired;
    }

    public void setInspRequired(String inspRequired) {
        this.inspRequired = inspRequired;
    }

    public String getPlanningStatus() {
        return planningStatus;
    }

    public void setPlanningStatus(String planningStatus) {
        this.planningStatus = planningStatus;
    }

    public String getPurchaseType() {
        return purchaseType;
    }

    public void setPurchaseType(String purchaseType) {
        this.purchaseType = purchaseType;
    }

    public String getContractHeader() {
        return contractHeader;
    }

    public void setContractHeader(String contractHeader) {
        this.contractHeader = contractHeader;
    }

    public long getContractLineItem() {
        return contractLineItem;
    }

    public void setContractLineItem(long contractLineItem) {
        this.contractLineItem = contractLineItem;
    }

    public String getPriorityRating() {
        return priorityRating;
    }

    public void setPriorityRating(String priorityRating) {
        this.priorityRating = priorityRating;
    }

    public String getTransactionStatus() {
        return transactionStatus;
    }

    public void setTransactionStatus(String transactionStatus) {
        this.transactionStatus = transactionStatus;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getPartDescription() {
        return partDescription;
    }

    public void setPartDescription(String partDescription) {
        this.partDescription = partDescription;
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

    public long getReleaseNumber() {
        return releaseNumber;
    }

    public void setReleaseNumber(long releaseNumber) {
        this.releaseNumber = releaseNumber;
    }

    public long getOrderQuantity() {
        return orderQuantity;
    }

    public void setOrderQuantity(long orderQuantity) {
        this.orderQuantity = orderQuantity;
    }

    public Date getDateMrpNeeded() {
        return dateMrpNeeded;
    }

    public void setDateMrpNeeded(Date dateMrpNeeded) {
        this.dateMrpNeeded = dateMrpNeeded;
    }

    public long getPurchaseNotesMtsn() {
        return purchaseNotesMtsn;
    }

    public void setPurchaseNotesMtsn(long purchaseNotesMtsn) {
        this.purchaseNotesMtsn = purchaseNotesMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public long getPurchaseHeaderNotesMtsn() {
        return purchaseHeaderNotesMtsn;
    }

    public void setPurchaseHeaderNotesMtsn(long purchaseHeaderNotesMtsn) {
        this.purchaseHeaderNotesMtsn = purchaseHeaderNotesMtsn;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public Date getDateScheduled() {
        return dateScheduled;
    }

    public void setDateScheduled(Date dateScheduled) {
        this.dateScheduled = dateScheduled;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public long getShipmentNumber() {
        return shipmentNumber;
    }

    public void setShipmentNumber(long shipmentNumber) {
        this.shipmentNumber = shipmentNumber;
    }
    
    public long getRiPoLineItemPk() {
        return riPoLineItemPk;
    }
    
    public void setRiPoLineItemPk(long riPoLineItemPk) {
        this.riPoLineItemPk = riPoLineItemPk;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }
    
}