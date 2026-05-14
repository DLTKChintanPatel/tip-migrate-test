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

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author rafiul
 */
@Entity
@Table(name = "TCM_INVENTORY")
public class TcmInventory extends DomainBase {

    @Column(name = "INVENTORY_ITEM_NUMBER", nullable = false, length = 101)
    private String inventoryItemNumber;
    @Column(name = "LOT_CODE", nullable = false, length = 50)
    private String lotCode;
    @Column(name = "CONTAINER", nullable = false, length = 50)
    private String container;
    @Column(name = "INVENTORY_STATUS", length = 50)
    private String inventoryStatus;
    @Column(name = "TOOL_NUM", length = 50)
    private String toolNum;
    @Column(name = "PO_NUMBER", length = 50)
    private String poNumber;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    @Column(name = "DATE_OF_INVENTORY", length = 8)
    private Date dateOfInventory;
    @Column(name = "RECEIVED_BY", length = 50)
    private String receivedBy;
    @Column(name = "RECEIVER_NUMBER", length = 50)
    private String receiverNumber;
    @Column(name = "REQUALIFICATION_PERFORMED")
    private long requalificationPerformed;
    @Column(name = "INSPECTED_BY", length = 50)
    private String inspectedBy;
    @Column(name = "COMMENT_MTSN")
    private long commentMtsn;
    @Column(name = "ATTACHMENT_GRP")
    private Long attachmentGrp;
    @Column(name = "REVISION")
    private long revision;
    @Column(name = "REVISED_BY", length = 50)
    private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_REVISED", length = 8)
    private Date dateRevised;
    @Column(name = "RECEIVER_DISPOSITION", length = 50)
    private String receiverDisposition;
    @Column(name = "CERTIFICATE_NUMBER", length = 50)
    private String certificateNumber;
    @Column(name = "PRE_RELEASE_NUMBER", length = 50)
    private String preReleaseNumber;
    @JsonProperty("rStatus")
    @Column(name = "R_STATUS", nullable = false, length = 2)
    private String rStatus;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "TCM_INVENTORY_PK")
    private long tcmInventoryPk;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    @Column(name = "SHELF_LIFE_EXPIRATION_DATE", length = 8)
    private Date shelfLifeExpirationDate;
    @Column(name = "PO_LINE")
    private long poLine;
    @Column(name = "PO_RELEASE_NUM")
    private long poReleaseNum;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    @Column(name = "DATE_RECEIVER_COMPLETED", length = 8)
    private Date dateReceiverCompleted;
    @Column(name = "REMAINING_ROOM_MINUTES")
    private Long remainingRoomMinutes;
    @Column(name = "TRANSACTION_SN")
    private Long transactionSn;
    @Column(name = "WORK_ORDER", length = 50)
    private String workOrder;
    @Column(name = "CONTAINER_OPENED", nullable = false, length = 1)
    private String containerOpened;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    @Column(name = "DATE_CONTAINER_OPENED", length = 8)
    private Date dateContainerOpened;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    @Column(name = "SHELF_LIFE_WIP_EXPIRATION_DATE", length = 8)
    private Date shelfLifeWipExpirationDate;
    @Column(name = "PART_NUMBER", length = 50)
    private String partNumber;
    @Column(name = "PART_BUYER", length = 12)
    private String partBuyer;
    @Column(name = "PART_PLANNER", length = 12)
    private String partPlanner;
    @Column(name = "ROOM_LIFE_MINUTES")
    private Long roomLifeMinutes;
    @Column(name = "REQUALIFICATION_LIMIT")
    private Long requalificationLimit;
    @Column(name = "MSL_LEVEL", nullable = false, length = 2)
    private String mslLevel;
    @Column(name = "MSDS_NUMBER", length = 10)
    private String msdsNumber;
    @Column(name = "SHELF_LIFE_DAYS_WIP")
    private Long shelfLifeDaysWip;
    @Column(name = "SHELF_LIFE_WARNING_DAYS")
    private Long shelfLifeWarningDays;
    @Column(name = "ROOM_LIFE_WARNING_MINUTES")
    private Long roomLifeWarningMinutes;
    @Column(name = "COOLER_LIFE_MINUTES")
    private Long coolerLifeMinutes;
    @Column(name = "COOLER_LIFE_WARNING_MINUTES")
    private Long coolerLifeWarningMinutes;
    @Column(name = "CONTRACT", length = 130)
    private String contract;
    @Column(name = "PROJECT", length = 50)
    private String project;
    @Column(name = "PRIORITY_RATING", length = 30)
    private String priorityRating;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    @Column(name = "MANUFACTURE_DATE", length = 8)
    private Date manufactureDate;
    @Column(name = "SUPPLIER", length = 30)
    private String supplier;
    @Column(name = "LIFE_LIMIT_DAYS")
    private Long lifeLimitDays;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    @Column(name = "LIFE_LIMIT_EXP_DATE", length = 8)
    private Date lifeLimitExpDate;
    @Column(name = "STOCK_ROOM_LOCATION", length = 25)
    private String stockRoomLocation;
    @Column(name = "INITIAL_CONTAINER_QTY")
    private BigDecimal initialContainerQty;
    @Column(name = "PARENT_INVENTORY_ITEM_NUMBER", length = 101)
    private String parentInventoryItemNumber;
    @Column(name = "SHELF_LIFE_CALC_DATE_TYPE", nullable = false, length = 1)
    private String shelfLifeCalcDateType;
    @Column(name = "REMAINING_CONTAINER_QTY")
    private BigDecimal remainingContainerQty;
    @Column(name = "REASON_FOR_ADJUSTMENT", length = 200)
    private String reasonForAdjustment;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    @Column(name = "STORAGE_LIFE_EXPIRATION_DATE", length = 8)
    private Date storageLifeExpirationDate;
    @Column(name = "REMAINING_HANDLING_LIFE_MINUTES")
    private Long remainingHandlingLifeMinutes;
    @Column(name = "STORAGE_LIFE_DAYS")
    private Long storageLifeDays;
    @Column(name = "HANDLING_LIFE_MINUTES")
    private Long handlingLifeMinutes;
    @Column(name = "HANDLING_LIFE_WARNING_MINUTES")
    private Long handlingLifeWarningMinutes;
    
    // Enhanced Requalification Modal Fields (Bug TFS-2331817)
    @Column(name = "STAGING_LIFE_MINUTES")
    private Long stagingLifeMinutes;
    @Column(name = "ACCUMULATED_TIME")
    private Long accumulatedTime;

    //    non db fields
    @Transient
    private String partDesc;
    @Transient
    private String supplierName;
    @Column(name = "LOCATION_CODE", length = 60)
    private String locationCode;
    @Transient
    private BigDecimal receiverQuantity;
    @Transient
    private String itemMasterUom;
    @Transient
    private String purchasingUom;
    @Transient
    private Long risn;
    @Transient
    private String inventoryStatusInactive;
    @Transient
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