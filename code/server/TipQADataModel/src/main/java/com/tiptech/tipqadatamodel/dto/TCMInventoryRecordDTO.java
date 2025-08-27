// LINT_TAG 76D7048D2FC75FBA8CFC71248970D2C0AA0A9FB378CFD90242A14D0EAF01F91B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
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
 * @author rafiul
 */
public class TCMInventoryRecordDTO extends BaseDTO {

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
    private long requalificationLimit;
    private long requalificationPerformed;
    private long commentMtsn;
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
    private String partNumber;
    private String partBuyer;
    private String partPlanner;
    private String partDesc;
    private String inspectedBy;
    private String receiverNumber;
    private String supplier;
    private String supplierName;
    private String siteCode;
    private long poLine;
    private long shelfLife;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date shelfLifeExpirationDate;
    private String msdsNumber;
    private long poReleaseNum;
    private long remainingRoomMinutes;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date dateReceiverCompleted;
    private String mslLevel;
    private long shelfLifeWarningDays;
    private long roomLifeMinutes;
    private long roomLifeWarningMinutes;
    private Long attachmentGrp;
    private String workOrder;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date dateContainerOpened;
    private String containerOpened;
    private String project;
    private String customerId;
    private String cureType;
    private String statusType;
    private long shelfLifeDaysWip;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date shelfLifeWipExpirationDate;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date manufactureDate;
    private String requireManufactureDate;
    private Long warnDaysPastManufacture;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date lifeLimitExpDate;
    private Long lifeLimitDays;
    private String stockRoomLocation;
    private Long transactionSn;
    private long coolerLifeMinutes;
    private long coolerLifeWarningMinutes;
    private String locationCode;
    private BigDecimal initialContainerQty;
    private String itemMasterUom;
    private String purchasingUom;
    private BigDecimal receiverQuantity;
    private Long risn;
    private BigDecimal workOrderQty;
    private String parentInventoryItemNumber;
    private String shelfLifeCalcDateType;
    private BigDecimal remainingContainerQty;
    private Long storageLifeDays;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date storageLifeExpirationDate;
    private Long handlingLifeMinutes;
    private Long handlingLifeWarningMinutes;
    private Long remainingHandlingLifeMinutes;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date dateOfReceiver;
    
    // Enhanced Requalification Modal Fields (Bug TFS-2331817)
    private Long mechanicalLifeMinutes;
    private Long stagingLifeMinutes;
    private Long accumulatedTime;

    public TCMInventoryRecordDTO() {
    }

    public TCMInventoryRecordDTO(String inventoryItemNumber, String lotCode, String container, String inventoryStatus, String toolNum, String poNumber, Date dateOfInventory, String receivedBy, long requalificationLimit, long requalificationPerformed, long commentMtsn, long revision, String revisedBy, Date dateRevised, String receiverDisposition, String certificateNumber, String preReleaseNumber, String rStatus, String businessUnit, long tcmInventoryPk, String partNumber, String partBuyer, String partPlanner, String partDesc, String inspectedBy, String receiverNumber, String supplier, String siteCode, long poLine, long shelfLife, Date shelfLifeExpirationDate, String msdsNumber, long poReleaseNum, Date dateReceiverCompleted, long remainingRoomMinutes, String mslLevel, long shelfLifeWarningDays, long roomLifeMinutes, long roomLifeWarningMinutes) {
        this.inventoryItemNumber = inventoryItemNumber;
        this.lotCode = lotCode;
        this.container = container;
        this.inventoryStatus = inventoryStatus;
        this.toolNum = toolNum;
        this.poNumber = poNumber;
        this.dateOfInventory = dateOfInventory;
        this.receivedBy = receivedBy;
        this.requalificationLimit = requalificationLimit;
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
        this.partNumber = partNumber;
        this.partBuyer = partBuyer;
        this.partPlanner = partPlanner;
        this.partDesc = partDesc;
        this.inspectedBy = inspectedBy;
        this.receiverNumber = receiverNumber;
        this.supplier = supplier;
        this.siteCode = siteCode;
        this.poLine = poLine;
        this.shelfLife = shelfLife;
        this.shelfLifeExpirationDate = shelfLifeExpirationDate;
        this.msdsNumber = msdsNumber;
        this.poReleaseNum = poReleaseNum;
        this.remainingRoomMinutes = remainingRoomMinutes;
        this.dateReceiverCompleted = dateReceiverCompleted;
        this.mslLevel = mslLevel;
        this.shelfLifeWarningDays = shelfLifeWarningDays;
        this.roomLifeMinutes = roomLifeMinutes;
        this.roomLifeWarningMinutes = roomLifeWarningMinutes;
    }
    
    public TCMInventoryRecordDTO(Object[] element){
        int i = 0;
        this.inventoryItemNumber = (String) element[i++];
        this.inventoryStatus = (String) element[i++];
        this.partNumber = (String) element[i++];
        this.partDesc = (String) element[i++];
        this.lotCode = (String) element[i++];
        this.container = (String) element[i++];
        this.shelfLifeExpirationDate = (Date) element[i++];
        this.remainingRoomMinutes = element[i] == null ? 0 : ((Number) element[i]).longValue();
        i++;
        this.preReleaseNumber = (String) element[i++];
        this.businessUnit = (String) element[i++];
        this.shelfLifeWarningDays = element[i] == null ? 0 : ((Number) element[i]).longValue();
        i++;
        this.receivedBy = (String) element[i++];
        this.dateRevised = (Date) element[i++];
        this.shelfLifeWipExpirationDate = (Date) element[i++];
        this.shelfLifeCalcDateType = (String) element[i++];
    }
    
    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }
    
    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getContainer() {
        return container;
    }

    public void setContainer(String container) {
        this.container = container;
    }

    public String getInventoryStatus() {
        return inventoryStatus;
    }

    public void setInventoryStatus(String inventoryStatus) {
        this.inventoryStatus = inventoryStatus;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public Date getDateOfInventory() {
        return dateOfInventory;
    }

    public void setDateOfInventory(Date dateOfInventory) {
        this.dateOfInventory = dateOfInventory;
    }

    public String getReceivedBy() {
        return receivedBy;
    }

    public void setReceivedBy(String receivedBy) {
        this.receivedBy = receivedBy;
    }

    public long getRequalificationLimit() {
        return requalificationLimit;
    }

    public void setRequalificationLimit(long requalificationLimit) {
        this.requalificationLimit = requalificationLimit;
    }

    public long getRequalificationPerformed() {
        return requalificationPerformed;
    }

    public void setRequalificationPerformed(long requalificationPerformed) {
        this.requalificationPerformed = requalificationPerformed;
    }

    public long getCommentMtsn() {
        return commentMtsn;
    }

    public void setCommentMtsn(long commentMtsn) {
        this.commentMtsn = commentMtsn;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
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

    public String getReceiverDisposition() {
        return receiverDisposition;
    }

    public void setReceiverDisposition(String receiverDisposition) {
        this.receiverDisposition = receiverDisposition;
    }

    public String getCertificateNumber() {
        return certificateNumber;
    }

    public void setCertificateNumber(String certificateNumber) {
        this.certificateNumber = certificateNumber;
    }

    public String getPreReleaseNumber() {
        return preReleaseNumber;
    }

    public void setPreReleaseNumber(String preReleaseNumber) {
        this.preReleaseNumber = preReleaseNumber;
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

    public long getTcmInventoryPk() {
        return tcmInventoryPk;
    }

    public void setTcmInventoryPk(long tcmInventoryPk) {
        this.tcmInventoryPk = tcmInventoryPk;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public String getPartBuyer() {
        return partBuyer;
    }

    public void setPartBuyer(String partBuyer) {
        this.partBuyer = partBuyer;
    }

    public String getPartPlanner() {
        return partPlanner;
    }

    public void setPartPlanner(String partPlanner) {
        this.partPlanner = partPlanner;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getInspectedBy() {
        return inspectedBy;
    }

    public void setInspectedBy(String inspectedBy) {
        this.inspectedBy = inspectedBy;
    }

    public String getReceiverNumber() {
        return receiverNumber;
    }

    public void setReceiverNumber(String receiverNumber) {
        this.receiverNumber = receiverNumber;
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

    public long getPoLine() {
        return poLine;
    }

    public void setPoLine(long poLine) {
        this.poLine = poLine;
    }

    public long getShelfLife() {
        return shelfLife;
    }

    public void setShelfLife(long shelfLife) {
        this.shelfLife = shelfLife;
    }

    public Date getShelfLifeExpirationDate() {
        return shelfLifeExpirationDate;
    }

    public void setShelfLifeExpirationDate(Date shelfLifeExpirationDate) {
        this.shelfLifeExpirationDate = shelfLifeExpirationDate;
    }

    public String getMsdsNumber() {
        return msdsNumber;
    }

    public void setMsdsNumber(String msdsNumber) {
        this.msdsNumber = msdsNumber;
    }

    public long getPoReleaseNum() {
        return poReleaseNum;
    }

    public void setPoReleaseNum(long poReleaseNum) {
        this.poReleaseNum = poReleaseNum;
    }

    public long getRemainingRoomMinutes() {
        return remainingRoomMinutes;
    }

    public void setRemainingRoomMinutes(long remainingRoomMinutes) {
        this.remainingRoomMinutes = remainingRoomMinutes;
    }

    public Date getDateReceiverCompleted() {
        return dateReceiverCompleted;
    }

    public void setDateReceiverCompleted(Date dateReceiverCompleted) {
        this.dateReceiverCompleted = dateReceiverCompleted;
    }

    public String getMslLevel() {
        return mslLevel;
    }

    public void setMslLevel(String mslLevel) {
        this.mslLevel = mslLevel;
    }

    public long getShelfLifeWarningDays() {
        return shelfLifeWarningDays;
    }

    public void setShelfLifeWarningDays(long shelfLifeWarningDays) {
        this.shelfLifeWarningDays = shelfLifeWarningDays;
    }

    public long getRoomLifeMinutes() {
        return roomLifeMinutes;
    }

    public void setRoomLifeMinutes(long roomLifeMinutes) {
        this.roomLifeMinutes = roomLifeMinutes;
    }

    public long getRoomLifeWarningMinutes() {
        return roomLifeWarningMinutes;
    }

    public void setRoomLifeWarningMinutes(long roomLifeWarningMinutes) {
        this.roomLifeWarningMinutes = roomLifeWarningMinutes;
    }

    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public Date getDateContainerOpened() {
        return dateContainerOpened;
    }

    public void setDateContainerOpened(Date dateContainerOpened) {
        this.dateContainerOpened = dateContainerOpened;
    }

    public String getContainerOpened() {
        return containerOpened;
    }

    public void setContainerOpened(String containerOpened) {
        this.containerOpened = containerOpened;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getCustomerId() {
        return customerId;
    }

    public void setCustomerId(String customerId) {
        this.customerId = customerId;
    }
   
    public String getCureType() {
        return cureType;
    }

    public void setCureType(String cureType) {
        this.cureType = cureType;
    }

    public String getStatusType() {
        return statusType;
    }

    public void setStatusType(String statusType) {
        this.statusType = statusType;
    }

    public long getShelfLifeDaysWip() {
        return shelfLifeDaysWip;
    }

    public void setShelfLifeDaysWip(long shelfLifeDaysWip) {
        this.shelfLifeDaysWip = shelfLifeDaysWip;
    }

    public Date getShelfLifeWipExpirationDate() {
        return shelfLifeWipExpirationDate;
    }

    public void setShelfLifeWipExpirationDate(Date shelfLifeWipExpirationDate) {
        this.shelfLifeWipExpirationDate = shelfLifeWipExpirationDate;
    }

    public void setManufactureDate(Date manufactureDate) {
        this.manufactureDate = manufactureDate;
    }

    public void setRequireManufactureDate(String requireManufactureDate) {
        this.requireManufactureDate = requireManufactureDate;
    }

    public void setWarnDaysPastManufacture(Long warnDaysPastManufacture) {
        this.warnDaysPastManufacture = warnDaysPastManufacture;
    }

    public Date getManufactureDate() {
        return manufactureDate;
    }

    public String getRequireManufactureDate() {
        return requireManufactureDate;
    }

    public Long getWarnDaysPastManufacture() {
        return warnDaysPastManufacture;
    }

    public Date getLifeLimitExpDate() {
        return lifeLimitExpDate;
    }

    public void setLifeLimitExpDate(Date lifeLimitExpDate) {
        this.lifeLimitExpDate = lifeLimitExpDate;
    }

    public Long getLifeLimitDays() {
        return lifeLimitDays;
    }

    public void setLifeLimitDays(Long lifeLimitDays) {
        this.lifeLimitDays = lifeLimitDays;
    }

    public String getStockRoomLocation() {
        return stockRoomLocation;
    }

    public void setStockRoomLocation(String stockRoomLocation) {
        this.stockRoomLocation = stockRoomLocation;
    }

    public Long getTransactionSn() {
        return transactionSn;
    }

    public void setTransactionSn(Long transactionSn) {
        this.transactionSn = transactionSn;
    }

    public long getCoolerLifeMinutes() {
        return coolerLifeMinutes;
    }

    public void setCoolerLifeMinutes(long coolerLifeMinutes) {
        this.coolerLifeMinutes = coolerLifeMinutes;
    }

    public long getCoolerLifeWarningMinutes() {
        return coolerLifeWarningMinutes;
    }

    public void setCoolerLifeWarningMinutes(long coolerLifeWarningMinutes) {
        this.coolerLifeWarningMinutes = coolerLifeWarningMinutes;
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
    public String getPurchasingUom() {
        return purchasingUom;
    }

    public void setPurchasingUom(String purchasingUom) {
        this.purchasingUom = purchasingUom;
    }

    public String getItemMasterUom() {
        return itemMasterUom;
    }

    public void setItemMasterUom(String itemMasterUom) {
        this.itemMasterUom = itemMasterUom;
    }

    public BigDecimal getReceiverQuantity() {
        return receiverQuantity;
    }

    public void setReceiverQuantity(BigDecimal receiverQuantity) {
        this.receiverQuantity = receiverQuantity;
    }

    public Long getRisn() {
        return risn;
    }

    public void setRisn(Long risn) {
        this.risn = risn;
    }

    public BigDecimal getWorkOrderQty() {
        return workOrderQty;
    }

    public void setWorkOrderQty(BigDecimal workOrderQty) {
        this.workOrderQty = workOrderQty;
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

    public BigDecimal getRemainingContainerQty() {
        return remainingContainerQty;
    }

    public void setRemainingContainerQty(BigDecimal remainingContainerQty) {
        this.remainingContainerQty = remainingContainerQty;
    }

    public Long getStorageLifeDays() {
        return storageLifeDays;
    }

    public void setStorageLifeDays(Long storageLifeDays) {
        this.storageLifeDays = storageLifeDays;
    }

    public Date getStorageLifeExpirationDate() {
        return storageLifeExpirationDate;
    }

    public void setStorageLifeExpirationDate(Date storageLifeExpirationDate) {
        this.storageLifeExpirationDate = storageLifeExpirationDate;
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

    public Long getRemainingHandlingLifeMinutes() {
        return remainingHandlingLifeMinutes;
    }

    public void setRemainingHandlingLifeMinutes(Long remainingHandlingLifeMinutes) {
        this.remainingHandlingLifeMinutes = remainingHandlingLifeMinutes;
    }

    public Date getDateOfReceiver() {
        return dateOfReceiver;
    }

    public void setDateOfReceiver(Date dateRec) {
        this.dateOfReceiver = dateRec;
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
