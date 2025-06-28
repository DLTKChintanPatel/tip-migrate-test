// LINT_TAG 1F4BD9C31E9CB1ADA01BE3FA0AC453379C20673CFD37C725C9339F896B863A06
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.TcmTransaction;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

public class IMInventoryTransactionRecordDTO {

    private String workOrder;
    private String parentWorkOrder;
    private String allocationStatus;
    private String inventoryItemNumber;
    private String inventoryStatus;
    private String partNumber;
    private String partDesc;
    private String lotCode;
    private String container;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date shelfLifeExpirationDate;
    private Long remainingRoomMinutes;
    private String preReleaseNumber;
    private String businessUnit;
    private Long shelfLifeWarningDays;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date shelfLifeWipExpirationDate;
    private Long coolerLifeWarningMinutes;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date lifeLimitExpDate;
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
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date dateRevised;
    private String receiverDisposition;
    private String certificateNumber;
    private String rStatus;
    private long tcmInventoryPk;
    private long poLine;
    private long poReleaseNum;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date dateReceiverCompleted;
    private Long transactionSn;
    private String containerOpened;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date dateContainerOpened;
    private String partBuyer;
    private String partPlanner;
    private Long roomLifeMinutes;
    private Long requalificationLimit;
    private String mslLevel;
    private String msdsNumber;
    private Long shelfLifeDaysWip;
    private Long roomLifeWarningMinutes;
    private Long coolerLifeMinutes;
    private TcmTransaction tcmTransaction;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date shelfLifeWipExpDate;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date manufactureDate;
    private Boolean transactionIn;
    private String stockRoomLocation;
    private String locationCode;
    private String parentInventoryItemNumber;
    private Long remainingCoolerMinutes;
    private BigDecimal initialContainerQty;
    private BigDecimal remainingContainerQty;
    private Long remainingHandlingLifeMinutes;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date storageLifeExpirationDate;
    private Long storageLifeDays;
    private Long handlingLifeMinutes;
    private Long handlingLifeWarningMinutes;

    public IMInventoryTransactionRecordDTO() {
    }

    public IMInventoryTransactionRecordDTO(Object[] element, boolean forWorkOrder) {
        int i = 0;
        this.inventoryItemNumber = (String) element[i++];
        this.inventoryStatus = (String) element[i++];
        this.partNumber = (String) element[i++];
        this.partDesc = (String) element[i++];
        this.lotCode = (String) element[i++];
        this.container = (String) element[i++];
        this.shelfLifeExpirationDate = (Date) element[i++];
        this.remainingRoomMinutes = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        this.preReleaseNumber = (String) element[i++];
        this.businessUnit = (String) element[i++];
        this.shelfLifeWarningDays = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        this.shelfLifeWipExpirationDate = (Date) element[i++];
        this.coolerLifeWarningMinutes = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        this.toolNum = (String)element[i++];
        this.poNumber = (String)element[i++];
        this.dateOfInventory = (Date)element[i++];
        this.receivedBy = (String)element[i++];
        this.receiverNumber = (String)element[i++];
        this.requalificationPerformed = element[i] != null ? ((BigDecimal)element[i]).longValue() : 0;
        i++;
        this.inspectedBy = (String)element[i++];
        this.commentMtsn = element[i] != null ? ((BigDecimal)element[i]).longValue() : 0;
        i++;
        this.attachmentGrp = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        this.revision = element[i] != null ? ((BigDecimal)element[i]).longValue() : 0;
        i++;
        this.revisedBy = (String)element[i++];
        this.dateRevised = (Date)element[i++];
        this.receiverDisposition = (String)element[i++];
        this.certificateNumber = (String)element[i++];
        this.rStatus = (String)element[i++];
        this.tcmInventoryPk = element[i] != null ? ((BigDecimal)element[i]).longValue() : 0;
        i++;
        this.poLine = element[i] != null ? ((BigDecimal)element[i]).longValue() : 0;
        i++;
        this.poReleaseNum = element[i] != null ? ((BigDecimal)element[i]).longValue() : 0;
        i++;
        this.dateReceiverCompleted = (Date)element[i++];
        this.transactionSn = element[i] != null ? ((BigDecimal)element[i]).longValue() : 0;
        i++;
        this.containerOpened = (String)element[i++];
        this.dateContainerOpened = (Date)element[i++];
        this.partBuyer = (String)element[i++];
        this.partPlanner = (String)element[i++];
        this.roomLifeMinutes = element[i] != null ? ((BigDecimal)element[i]).longValue() : 0;
        i++;
        this.requalificationLimit = element[i] != null ? ((BigDecimal)element[i]).longValue() : 0;
        i++;
        this.mslLevel = (String)element[i++];
        this.msdsNumber = (String)element[i++];
        this.shelfLifeDaysWip = element[i] != null ? ((BigDecimal)element[i]).longValue() : 0;
        i++;
        this.roomLifeWarningMinutes = element[i] != null ? ((BigDecimal)element[i]).longValue() : 0;
        i++;
        this.coolerLifeMinutes = element[i] != null ? ((BigDecimal)element[i]).longValue() : 0;
        i++;
        this.lifeLimitExpDate = (Date)element[i++];
        this.initialContainerQty = (BigDecimal) element[i++];
        this.remainingContainerQty = (BigDecimal) element[i++];
        this.remainingHandlingLifeMinutes = (element[i] == null)? 0L : ((BigDecimal) element[i]).longValue();
        i++;
        if(forWorkOrder){
          this.workOrder = (String) element[i++];
          this.allocationStatus = (String) element[i++];
          this.parentWorkOrder = (String) element[i++];
          if(StringHelper.isNullorEmpty(this.parentWorkOrder)) {
              this.parentWorkOrder = this.workOrder;
              this.workOrder = null;
          }
          this.remainingCoolerMinutes = (element[i] == null) ? 0L : ((BigDecimal) element[i]).longValue();
          i++;
        }
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getParentWorkOrder() {
        return parentWorkOrder;
    }

    public void setParentWorkOrder(String parentWorkOrder) {
        this.parentWorkOrder = parentWorkOrder;
    }

    public String getAllocationStatus() {
        return allocationStatus;
    }

    public void setAllocationStatus(String allocationStatus) {
        this.allocationStatus = allocationStatus;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public String getInventoryStatus() {
        return inventoryStatus;
    }

    public void setInventoryStatus(String inventoryStatus) {
        this.inventoryStatus = inventoryStatus;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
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

    public Date getShelfLifeExpirationDate() {
        return shelfLifeExpirationDate;
    }

    public void setShelfLifeExpirationDate(Date shelfLifeExpirationDate) {
        this.shelfLifeExpirationDate = shelfLifeExpirationDate;
    }

    public Long getRemainingRoomMinutes() {
        return remainingRoomMinutes;
    }

    public void setRemainingRoomMinutes(Long remainingRoomMinutes) {
        this.remainingRoomMinutes = remainingRoomMinutes;
    }

    public String getPreReleaseNumber() {
        return preReleaseNumber;
    }

    public void setPreReleaseNumber(String preReleaseNumber) {
        this.preReleaseNumber = preReleaseNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Long getShelfLifeWarningDays() {
        return shelfLifeWarningDays;
    }

    public void setShelfLifeWarningDays(Long shelfLifeWarningDays) {
        this.shelfLifeWarningDays = shelfLifeWarningDays;
    }

    public Date getShelfLifeWipExpirationDate() {
        return shelfLifeWipExpirationDate;
    }

    public void setShelfLifeWipExpirationDate(Date shelfLifeWipExpirationDate) {
        this.shelfLifeWipExpirationDate = shelfLifeWipExpirationDate;
    }

    public Long getCoolerLifeWarningMinutes() {
        return coolerLifeWarningMinutes;
    }

    public void setCoolerLifeWarningMinutes(Long coolerLifeWarningMinutes) {
        this.coolerLifeWarningMinutes = coolerLifeWarningMinutes;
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

    public long getRequalificationPerformed() {
        return requalificationPerformed;
    }

    public void setRequalificationPerformed(long requalificationPerformed) {
        this.requalificationPerformed = requalificationPerformed;
    }

    public String getReceiverNumber() {
        return receiverNumber;
    }

    public void setReceiverNumber(String receiverNumber) {
        this.receiverNumber = receiverNumber;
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

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public long getTcmInventoryPk() {
        return tcmInventoryPk;
    }

    public void setTcmInventoryPk(long tcmInventoryPk) {
        this.tcmInventoryPk = tcmInventoryPk;
    }

    public Long getPoLine() {
        return poLine;
    }

    public void setPoLine(long poLine) {
        this.poLine = poLine;
    }

    public long getPoReleaseNum() {
        return poReleaseNum;
    }

    public void setPoReleaseNum(long poReleaseNum) {
        this.poReleaseNum = poReleaseNum;
    }

    public Date getDateReceiverCompleted() {
        return dateReceiverCompleted;
    }

    public void setDateReceiverCompleted(Date dateReceiverCompleted) {
        this.dateReceiverCompleted = dateReceiverCompleted;
    }

    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public Long getTransactionSn() {
        return transactionSn;
    }

    public void setTransactionSn(Long transactionSn) {
        this.transactionSn = transactionSn;
    }

    public String getContainerOpened() {
        return containerOpened;
    }

    public void setContainerOpened(String containerOpened) {
        this.containerOpened = containerOpened;
    }

    public Date getDateContainerOpened() {
        return dateContainerOpened;
    }

    public void setDateContainerOpened(Date dateContainerOpened) {
        this.dateContainerOpened = dateContainerOpened;
    }

    public String getPartBuyer() {
        return this.partBuyer;
    }

    public void setPartBuyer(String partBuyer) {
        this.partBuyer = partBuyer;
    }

    public String getPartPlanner() {
        return this.partPlanner;
    }

    public void setPartPlanner(String partPlanner) {
        this.partPlanner = partPlanner;
    }

    public Long getRoomLifeMinutes() {
        return roomLifeMinutes;
    }

    public void setRoomLifeMinutes(Long roomLifeMinutes) {
        this.roomLifeMinutes = roomLifeMinutes;
    }

    public Long getRequalificationLimit() {
        return requalificationLimit;
    }

    public void setRequalificationLimit(Long requalificationLimit) {
        this.requalificationLimit = requalificationLimit;
    }

    public String getMslLevel() {
        return this.mslLevel;
    }

    public void setMslLevel(String mslLevel) {
        this.mslLevel = mslLevel;
    }

    public String getMsdsNumber() {
        return this.msdsNumber;
    }

    public void setMsdsNumber(String msdsNumber) {
        this.msdsNumber = msdsNumber;
    }

    public Long getShelfLifeDaysWip() {
        return shelfLifeDaysWip;
    }

    public void setShelfLifeDaysWip(Long shelfLifeDaysWip) {
        this.shelfLifeDaysWip = shelfLifeDaysWip;
    }

    public Long getRoomLifeWarningMinutes() {
        return roomLifeWarningMinutes;
    }

    public void setRoomLifeWarningMinutes(Long roomLifeWarningMinutes) {
        this.roomLifeWarningMinutes = roomLifeWarningMinutes;
    }

    public Long getCoolerLifeMinutes() {
        return coolerLifeMinutes;
    }

    public void setCoolerLifeMinutes(Long coolerLifeMinutes) {
        this.coolerLifeMinutes = coolerLifeMinutes;
    }

    public String getInspectedBy() {
        return inspectedBy;
    }

    public void setInspectedBy(String inspectedBy) {
        this.inspectedBy = inspectedBy;
    }

    public TcmTransaction getTcmTransaction() {
        return tcmTransaction;
    }

    public void setTcmTransaction(TcmTransaction tcmTransaction) {
        this.tcmTransaction = tcmTransaction;
    }

    public Date getLifeLimitExpDate() {
        return lifeLimitExpDate;
    }

    public void setLifeLimitExpDate(Date lifeLimitExpDate) {
        this.lifeLimitExpDate = lifeLimitExpDate;
    }

    public Date getShelfLifeWipExpDate() {
        return shelfLifeWipExpDate;
    }

    public void setShelfLifeWipExpDate(Date shelfLifeWipExpDate) {
        this.shelfLifeWipExpDate = shelfLifeWipExpDate;
    }

    public Date getManufactureDate() {
        return manufactureDate;
    }

    public void setManufactureDate(Date manufactureDate) {
        this.manufactureDate = manufactureDate;
    }

    public Boolean getTransactionIn() {
        return transactionIn;
    }

    public void setTransactionIn(Boolean transactionIn) {
        this.transactionIn = transactionIn;
    }

    public String getStockRoomLocation() {
        return stockRoomLocation;
    }

    public void setStockRoomLocation(String stockRoomLocation) {
        this.stockRoomLocation = stockRoomLocation;
    }

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public String getParentInventoryItemNumber() {
        return parentInventoryItemNumber;
    }

    public void setParentInventoryItemNumber(String parentInventoryItemNumber) {
        this.parentInventoryItemNumber = parentInventoryItemNumber;
    }

    public Long getRemainingCoolerMinutes() {
        return remainingCoolerMinutes;
    }

    public void setRemainingCoolerMinutes(Long remainingCoolerMinutes) {
        this.remainingCoolerMinutes = remainingCoolerMinutes;
    }
    public BigDecimal getInitialContainerQty() {
        return initialContainerQty;
    }

    public void setInitialContainerQty(BigDecimal initialContainerQty) {
        this.initialContainerQty = initialContainerQty;
    }

    public BigDecimal getRemainingContainerQty() {
        return remainingContainerQty;
    }

    public void setRemainingContainerQty(BigDecimal remainingContainerQty) {
        this.remainingContainerQty = remainingContainerQty;
    }

    public Long getRemainingHandlingLifeMinutes() {
        return remainingHandlingLifeMinutes;
    }

    public void setRemainingHandlingLifeMinutes(Long remainingHandlingLifeMinutes) {
        this.remainingHandlingLifeMinutes = remainingHandlingLifeMinutes;
    }

    public Date getStorageLifeExpirationDate() {
        return storageLifeExpirationDate;
    }

    public void setStorageLifeExpirationDate(Date storageLifeExpirationDate) {
        this.storageLifeExpirationDate = storageLifeExpirationDate;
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
}
