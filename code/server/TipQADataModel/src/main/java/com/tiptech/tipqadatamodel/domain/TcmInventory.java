// LINT_TAG 20B32F1F6F78E3991C88B5C891B235B3A77626160051602BDB98B7AD2A1632A0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author rafiul
 */
public class TcmInventory extends DomainBase {

    private String inventoryItemNumber;
    private String lotCode;
    private String container;
    private String inventoryStatus;
    private String toolNum;
    private String poNumber;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date dateOfInventory;
    private String receivedBy;
    private String receiverNumber;
    private long requalificationPerformed;
    private String inspectedBy;
    private long commentMtsn;
    private Long attachmentGrp;
    private long revision;
    private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateRevised;
    private String receiverDisposition;
    private String certificateNumber;
    private String preReleaseNumber;
    @JsonProperty("rStatus")
    private String rStatus;
    private String businessUnit;
    private long tcmInventoryPk;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date shelfLifeExpirationDate;
    private long poLine;
    private long poReleaseNum;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date dateReceiverCompleted;
    private Long remainingRoomMinutes;
    private Long transactionSn;
    private String workOrder;
    private String containerOpened;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date dateContainerOpened;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date shelfLifeWipExpirationDate;
    private String partNumber;
    private String partBuyer;
    private String partPlanner;
    private Long roomLifeMinutes;
    private Long requalificationLimit;
    private String mslLevel;
    private String msdsNumber;
    private Long shelfLifeDaysWip;
    private Long shelfLifeWarningDays;
    private Long roomLifeWarningMinutes;
    private Long coolerLifeMinutes;
    private Long coolerLifeWarningMinutes;
    private String contract;
    private String project;
    private String priorityRating;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date manufactureDate;
    private String supplier;
    private Long lifeLimitDays;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date lifeLimitExpDate;
    private String stockRoomLocation;
    private BigDecimal initialContainerQty;
    private String parentInventoryItemNumber;
    private String shelfLifeCalcDateType;
    private BigDecimal remainingContainerQty;
    private String reasonForAdjustment;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date storageLifeExpirationDate;
    private Long remainingHandlingLifeMinutes;
    private Long storageLifeDays;
    private Long handlingLifeMinutes;
    private Long handlingLifeWarningMinutes;
    
    // Enhanced Requalification Modal Fields (Bug TFS-2331817)
    private Long mechanicalLifeMinutes;
    private Long stagingLifeMinutes;
    private Long accumulatedTime;

    //    non db fields
    private String partDesc;
    private String supplierName;
    private String locationCode;
    private BigDecimal receiverQuantity;
    private String itemMasterUom;
    private String purchasingUom;
    private Long risn;
    private String inventoryStatusInactive;
    private String inventoryStatusType;

    public TcmInventory() {
    }

    public TcmInventory(String inventoryItemNumber, String lotCode, String container,String inventoryStatus, String toolNum, String poNumber, Date dateOfInventory, String receivedBy, String receiverNumber, long requalificationPerformed, String inspectedBy, long commentMtsn, long revision, String revisedBy, Date dateRevised, String receiverDisposition, String certificateNumber, String preReleaseNumber, String rStatus, String businessUnit, long tcmInventoryPk, Date shelfLifeExpirationDate, long poLine, long poReleaseNum, Date dateReceiverCompleted, Long remainingRoomMinutes, String shelfLifeCalcDateType) {
        this.inventoryItemNumber = inventoryItemNumber;
        this.lotCode = lotCode;
        this.container = container;
        this.inventoryStatus = inventoryStatus;
        this.toolNum = toolNum;
        this.poNumber = poNumber;
        this.dateOfInventory = dateOfInventory;
        this.receivedBy = receivedBy;
        this.requalificationPerformed = requalificationPerformed;
        this.commentMtsn = commentMtsn;
        this.revision = revision;
        this.revisedBy = revisedBy;
        this.dateRevised = dateRevised;
        this.receiverDisposition = receiverDisposition;
        this.certificateNumber = certificateNumber;
        this.preReleaseNumber = preReleaseNumber;
        this.rStatus = rStatus;
        this.businessUnit = businessUnit;
        this.tcmInventoryPk = tcmInventoryPk;
        this.receiverNumber = receiverNumber;
        this.inspectedBy = inspectedBy;
        this.shelfLifeExpirationDate = shelfLifeExpirationDate;
        this.poLine = poLine;
        this.poReleaseNum = poReleaseNum;
        this.dateReceiverCompleted = dateReceiverCompleted;
        this.remainingRoomMinutes = remainingRoomMinutes;
        this.shelfLifeCalcDateType = shelfLifeCalcDateType;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public void setContainer(String container) {
        this.container = container;
    }

    public void setInventoryStatus(String inventoryStatus) {
        this.inventoryStatus = inventoryStatus;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public void setDateOfInventory(Date dateOfInventory) {
        this.dateOfInventory = dateOfInventory;
    }

    public void setReceivedBy(String receivedBy) {
        this.receivedBy = receivedBy;
    }

    public void setReceiverNumber(String receiverNumber) {
        this.receiverNumber = receiverNumber;
    }

    public void setRequalificationPerformed(long requalificationPerformed) {
        this.requalificationPerformed = requalificationPerformed;
    }

    public void setInspectedBy(String inspectedBy) {
        this.inspectedBy = inspectedBy;
    }

    public void setCommentMtsn(long commentMtsn) {
        this.commentMtsn = commentMtsn;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public void setReceiverDisposition(String receiverDisposition) {
        this.receiverDisposition = receiverDisposition;
    }

    public void setCertificateNumber(String certificateNumber) {
        this.certificateNumber = certificateNumber;
    }

    public void setPreReleaseNumber(String preReleaseNumber) {
        this.preReleaseNumber = preReleaseNumber;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public void setTcmInventoryPk(long tcmInventoryPk) {
        this.tcmInventoryPk = tcmInventoryPk;
    }

    public void setShelfLifeExpirationDate(Date shelfLifeExpirationDate) {
        this.shelfLifeExpirationDate = shelfLifeExpirationDate;
    }

    public void setPoLine(long poLine) {
        this.poLine = poLine;
    }

    public void setPoReleaseNum(long poReleaseNum) {
        this.poReleaseNum = poReleaseNum;
    }

    public void setDateReceiverCompleted(Date dateReceiverCompleted) {
        this.dateReceiverCompleted = dateReceiverCompleted;
    }

    public void setRemainingRoomMinutes(Long remainingRoomMinutes) {
        this.remainingRoomMinutes = remainingRoomMinutes;
    }

    public void setTransactionSn(Long transactionSn) {
        this.transactionSn = transactionSn;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public void setContainerOpened(String containerOpened) {
        this.containerOpened = containerOpened;
    }

    public void setDateContainerOpened(Date dateContainerOpened) {
        this.dateContainerOpened = dateContainerOpened;
    }

    public void setShelfLifeWipExpirationDate(Date shelfLifeWipExpirationDate) {
        this.shelfLifeWipExpirationDate = shelfLifeWipExpirationDate;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public void setPartBuyer(String partBuyer) {
        this.partBuyer = partBuyer;
    }

    public void setPartPlanner(String partPlanner) {
        this.partPlanner = partPlanner;
    }

    public void setRoomLifeMinutes(Long roomLifeMinutes) {
        this.roomLifeMinutes = roomLifeMinutes;
    }

    public void setRequalificationLimit(Long requalificationLimit) {
        this.requalificationLimit = requalificationLimit;
    }

    public void setMslLevel(String mslLevel) {
        this.mslLevel = mslLevel;
    }

    public void setMsdsNumber(String msdsNumber) {
        this.msdsNumber = msdsNumber;
    }

    public void setShelfLifeDaysWip(Long shelfLifeDaysWip) {
        this.shelfLifeDaysWip = shelfLifeDaysWip;
    }

    public void setShelfLifeWarningDays(Long shelfLifeWarningDays) {
        this.shelfLifeWarningDays = shelfLifeWarningDays;
    }

    public void setRoomLifeWarningMinutes(Long roomLifeWarningMinutes) {
        this.roomLifeWarningMinutes = roomLifeWarningMinutes;
    }

    public void setCoolerLifeMinutes(Long coolerLifeMinutes) {
        this.coolerLifeMinutes = coolerLifeMinutes;
    }

    public void setCoolerLifeWarningMinutes(Long coolerLifeWarningMinutes) {
        this.coolerLifeWarningMinutes = coolerLifeWarningMinutes;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public void setPriorityRating(String priorityRating) {
        this.priorityRating = priorityRating;
    }

    public void setManufactureDate(Date manufactureDate) {
        this.manufactureDate = manufactureDate;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public String getLotCode() {
        return lotCode;
    }

    public String getContainer() {
        return container;
    }

    public String getInventoryStatus() {
        return inventoryStatus;
    }

    public String getToolNum() {
        return toolNum;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public Date getDateOfInventory() {
        return dateOfInventory;
    }

    public String getReceivedBy() {
        return receivedBy;
    }

    public String getReceiverNumber() {
        return receiverNumber;
    }

    public long getRequalificationPerformed() {
        return requalificationPerformed;
    }

    public String getInspectedBy() {
        return inspectedBy;
    }

    public long getCommentMtsn() {
        return commentMtsn;
    }

    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public long getRevision() {
        return revision;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public String getReceiverDisposition() {
        return receiverDisposition;
    }

    public String getCertificateNumber() {
        return certificateNumber;
    }

    public String getPreReleaseNumber() {
        return preReleaseNumber;
    }

    public String getrStatus() {
        return rStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public long getTcmInventoryPk() {
        return tcmInventoryPk;
    }

    public Date getShelfLifeExpirationDate() {
        return shelfLifeExpirationDate;
    }

    public long getPoLine() {
        return poLine;
    }

    public long getPoReleaseNum() {
        return poReleaseNum;
    }

    public Date getDateReceiverCompleted() {
        return dateReceiverCompleted;
    }

    public Long getRemainingRoomMinutes() {
        return remainingRoomMinutes;
    }

    public Long getTransactionSn() {
        return transactionSn;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public String getContainerOpened() {
        return containerOpened;
    }

    public Date getDateContainerOpened() {
        return dateContainerOpened;
    }

    public Date getShelfLifeWipExpirationDate() {
        return shelfLifeWipExpirationDate;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public String getPartBuyer() {
        return partBuyer;
    }

    public String getPartPlanner() {
        return partPlanner;
    }

    public Long getRoomLifeMinutes() {
        return roomLifeMinutes;
    }

    public Long getRequalificationLimit() {
        return requalificationLimit;
    }

    public String getMslLevel() {
        return mslLevel;
    }

    public String getMsdsNumber() {
        return msdsNumber;
    }

    public Long getShelfLifeDaysWip() {
        return shelfLifeDaysWip;
    }

    public Long getShelfLifeWarningDays() {
        return shelfLifeWarningDays;
    }

    public Long getRoomLifeWarningMinutes() {
        return roomLifeWarningMinutes;
    }

    public Long getCoolerLifeMinutes() {
        return coolerLifeMinutes;
    }

    public Long getCoolerLifeWarningMinutes() {
        return coolerLifeWarningMinutes;
    }

    public String getContract() {
        return contract;
    }

    public String getProject() {
        return project;
    }

    public String getPriorityRating() {
        return priorityRating;
    }

    public Date getManufactureDate() {
        return manufactureDate;
    }

    public String getSupplier() {
        return supplier;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public Long getLifeLimitDays() {
        return lifeLimitDays;
    }

    public void setLifeLimitDays(Long lifeLimitDays) {
        this.lifeLimitDays = lifeLimitDays;
    }

    public Date getLifeLimitExpDate() {
        return lifeLimitExpDate;
    }

    public void setLifeLimitExpDate(Date lifeLimitExpDate) {
        this.lifeLimitExpDate = lifeLimitExpDate;
    }

    public String getStockRoomLocation() {
        return stockRoomLocation;
    }

    public void setStockRoomLocation(String stockRoomLocation) {
        this.stockRoomLocation = stockRoomLocation;
    }

    public BigDecimal getInitialContainerQty() {
        return initialContainerQty;
    }

    public void setInitialContainerQty(BigDecimal initialContainerQty) {
        this.initialContainerQty = initialContainerQty;
    }

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public BigDecimal getReceiverQuantity() {
        return receiverQuantity;
    }

    public void setReceiverQuantity(BigDecimal receiverQuantity) {
        this.receiverQuantity = receiverQuantity;
    }

    public String getItemMasterUom() {
        return itemMasterUom;
    }

    public void setItemMasterUom(String itemMasterUom) {
        this.itemMasterUom = itemMasterUom;
    }

    public String getPurchasingUom() {
        return purchasingUom;
    }

    public void setPurchasingUom(String purchasingUom) {
        this.purchasingUom = purchasingUom;
    }

    public Long getRisn() {
        return risn;
    }

    public void setRisn(Long risn) {
        this.risn = risn;
    }

    public String getParentInventoryItemNumber() {
        return parentInventoryItemNumber;
    }

    public void setParentInventoryItemNumber(String parentInventoryItemNumber) {
        this.parentInventoryItemNumber = parentInventoryItemNumber;
    }

    public String getShelfLifeCalcDateType() {
        return shelfLifeCalcDateType;
    }

    public void setShelfLifeCalcDateType(String shelfLifeCalcDateType) {
        this.shelfLifeCalcDateType = shelfLifeCalcDateType;
    }

    public String getInventoryStatusInactive() {
        return inventoryStatusInactive;
    }

    public void setInventoryStatusInactive(String inventoryStatusInactive) {
        this.inventoryStatusInactive = inventoryStatusInactive;
    }
    public BigDecimal getRemainingContainerQty() {
        return remainingContainerQty;
    }

    public void setRemainingContainerQty(BigDecimal remainingContainerQty) {
        this.remainingContainerQty = remainingContainerQty;
    }

    public String getReasonForAdjustment() {
        return reasonForAdjustment;
    }

    public void setReasonForAdjustment(String reasonForAdjustment) {
        this.reasonForAdjustment = reasonForAdjustment;
    }

    public Date getStorageLifeExpirationDate() {
        return storageLifeExpirationDate;
    }

    public void setStorageLifeExpirationDate(Date storageLifeExpirationDate) {
        this.storageLifeExpirationDate = storageLifeExpirationDate;
    }

    public Long getRemainingHandlingLifeMinutes() {
        return remainingHandlingLifeMinutes;
    }

    public void setRemainingHandlingLifeMinutes(Long remainingHandlingLifeMinutes) {
        this.remainingHandlingLifeMinutes = remainingHandlingLifeMinutes;
    }

    public Long getStorageLifeDays() {
        return storageLifeDays;
    }

    public void setStorageLifeDays(Long storageLifeDays) {
        this.storageLifeDays = storageLifeDays;
    }

    public Long getHandlingLifeMinutes() {
        return handlingLifeMinutes;
    }

    public void setHandlingLifeMinutes(Long handlingLifeMinutes) {
        this.handlingLifeMinutes = handlingLifeMinutes;
    }

    public Long getHandlingLifeWarningMinutes() {
        return handlingLifeWarningMinutes;
    }

    public void setHandlingLifeWarningMinutes(Long handlingLifeWarningMinutes) {
        this.handlingLifeWarningMinutes = handlingLifeWarningMinutes;
    }

    public String getInventoryStatusType() {
        return inventoryStatusType;
    }

    public void setInventoryStatusType(String inventoryStatusType) {
        this.inventoryStatusType = inventoryStatusType;
    }

    // Enhanced Requalification Modal Getters and Setters (Bug TFS-2331817)
    public Long getMechanicalLifeMinutes() {
        return mechanicalLifeMinutes;
    }

    public void setMechanicalLifeMinutes(Long mechanicalLifeMinutes) {
        this.mechanicalLifeMinutes = mechanicalLifeMinutes;
    }

    public Long getStagingLifeMinutes() {
        return stagingLifeMinutes;
    }

    public void setStagingLifeMinutes(Long stagingLifeMinutes) {
        this.stagingLifeMinutes = stagingLifeMinutes;
    }

    public Long getAccumulatedTime() {
        return accumulatedTime;
    }

    public void setAccumulatedTime(Long accumulatedTime) {
        this.accumulatedTime = accumulatedTime;
    }
}
