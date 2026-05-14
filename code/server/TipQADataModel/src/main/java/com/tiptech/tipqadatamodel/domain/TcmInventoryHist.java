// LINT_TAG B6FD421B9E6F094AD752329A37FBE7F4EDA4EEAF26E0D98D80084D19AEA11802
package com.tiptech.tipqadatamodel.domain;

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

@Entity
@Table(name = "TCM_INVENTORY_HIST")
public class TcmInventoryHist extends DomainBase {

    @Column(name = "INVENTORY_ITEM_NUMBER", nullable = false, length = 101)
    private String inventoryItemNumber;
    @Column(name = "LOT_CODE", nullable = false, length = 50)
    private String lotCode;
    @Column(name = "CONTAINER", nullable = false, length = 50)
    private String container;
    @Column(name = "TOOL_NUM", length = 50)
    private String toolNum;
    @Column(name = "INVENTORY_STATUS", length = 50)
    private String inventoryStatus;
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
    private Long requalificationPerformed;
    @Column(name = "INSPECTED_BY", length = 50)
    private String inspectedBy;
    @Column(name = "COMMENT_MTSN")
    private Long commentMtsn;
    @Column(name = "ATTACHMENT_GRP")
    private Long attachmentGrp;
    @Column(name = "REVISION")
    private Long revision;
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
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    @Column(name = "SHELF_LIFE_EXPIRATION_DATE", length = 8)
    private Date shelfLifeExpirationDate;
    @Column(name = "PO_LINE")
    private Long poLine;
    @Column(name = "PO_RELEASE_NUM")
    private Long poReleaseNum;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    @Column(name = "DATE_RECEIVER_COMPLETED", length = 8)
    private Date dateReceiverCompleted;
    @Column(name = "REMAINING_ROOM_MINUTES")
    private Long remainingRoomMinutes;
    @Column(name = "R_STATUS", nullable = false, length = 2)
    private String rStatus;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "TCM_INVENTORY_PK", nullable = false)
    private long tcmInventoryPk;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "TCM_INVENTORY_HIST_PK")
    private long tcmInventoryHistPk;
    @Column(name = "WORK_ORDER", length = 50)
    private String workOrder;
    @Column(name = "CONTAINER_OPENED", nullable = false, length = 1)
    private String containerOpened;
    @Column(name = "DATE_CONTAINER_OPENED", length = 8)
    private Date dateContainerOpened;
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
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    @Column(name = "SHELF_LIFE_WIP_EXPIRATION_DATE", length = 8)
    private Date shelfLifeWipExpirationDate;
    @Column(name = "LIFE_LIMIT_DAYS")
    private Long lifeLimitDays;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    @Column(name = "LIFE_LIMIT_EXP_DATE", length = 8)
    private Date lifeLimitExpDate;
    @Column(name = "STOCK_ROOM_LOCATION", length = 25)
    private String stockRoomLocation;
    @Column(name = "LOCATION_CODE", length = 60)
    private String locationCode;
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

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getInventoryStatus() {
        return inventoryStatus;
    }

    public void setInventoryStatus(String inventoryStatus) {
        this.inventoryStatus = inventoryStatus;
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

    public String getReceiverNumber() {
        return receiverNumber;
    }

    public void setReceiverNumber(String receiverNumber) {
        this.receiverNumber = receiverNumber;
    }

    public Long getRequalificationPerformed() {
        return requalificationPerformed;
    }

    public void setRequalificationPerformed(Long requalificationPerformed) {
        this.requalificationPerformed = requalificationPerformed;
    }

    public String getInspectedBy() {
        return inspectedBy;
    }

    public void setInspectedBy(String inspectedBy) {
        this.inspectedBy = inspectedBy;
    }

    public Long getCommentMtsn() {
        return commentMtsn;
    }

    public void setCommentMtsn(Long commentMtsn) {
        this.commentMtsn = commentMtsn;
    }

    public Long getRevision() {
        return revision;
    }

    public void setRevision(Long revision) {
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

    public Date getShelfLifeExpirationDate() {
        return shelfLifeExpirationDate;
    }

    public void setShelfLifeExpirationDate(Date shelfLifeExpirationDate) {
        this.shelfLifeExpirationDate = shelfLifeExpirationDate;
    }

    public Long getPoLine() {
        return poLine;
    }

    public void setPoLine(Long poLine) {
        this.poLine = poLine;
    }

    public Long getPoReleaseNum() {
        return poReleaseNum;
    }

    public void setPoReleaseNum(Long poReleaseNum) {
        this.poReleaseNum = poReleaseNum;
    }

    public Date getDateReceiverCompleted() {
        return dateReceiverCompleted;
    }

    public void setDateReceiverCompleted(Date dateReceiverCompleted) {
        this.dateReceiverCompleted = dateReceiverCompleted;
    }

    public Long getRemainingRoomMinutes() {
        return remainingRoomMinutes;
    }

    public void setRemainingRoomMinutes(Long remainingRoomMinutes) {
        this.remainingRoomMinutes = remainingRoomMinutes;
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

    public long getTcmInventoryHistPk() {
        return tcmInventoryHistPk;
    }

    public void setTcmInventoryHistPk(long tcmInventoryHistPk) {
        this.tcmInventoryHistPk = tcmInventoryHistPk;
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

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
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
        return mslLevel;
    }

    public void setMslLevel(String mslLevel) {
        this.mslLevel = mslLevel;
    }

    public String getMsdsNumber() {
        return msdsNumber;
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

    public Long getShelfLifeWarningDays() {
        return shelfLifeWarningDays;
    }

    public void setShelfLifeWarningDays(Long shelfLifeWarningDays) {
        this.shelfLifeWarningDays = shelfLifeWarningDays;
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

    public Long getCoolerLifeWarningMinutes() {
        return coolerLifeWarningMinutes;
    }

    public void setCoolerLifeWarningMinutes(Long coolerLifeWarningMinutes) {
        this.coolerLifeWarningMinutes = coolerLifeWarningMinutes;
    }

    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getPriorityRating() {
        return priorityRating;
    }

    public void setPriorityRating(String priorityRating) {
        this.priorityRating = priorityRating;
    }

    public Date getManufactureDate() {
        return manufactureDate;
    }

    public void setManufactureDate(Date manufactureDate) {
        this.manufactureDate = manufactureDate;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public Date getShelfLifeWipExpirationDate() {
        return shelfLifeWipExpirationDate;
    }

    public void setShelfLifeWipExpirationDate(Date shelfLifeWipExpirationDate) {
        this.shelfLifeWipExpirationDate = shelfLifeWipExpirationDate;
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

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public BigDecimal getInitialContainerQty() {
        return initialContainerQty;
    }

    public void setInitialContainerQty(BigDecimal initialContainerQty) {
        this.initialContainerQty = initialContainerQty;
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
}