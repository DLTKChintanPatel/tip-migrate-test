// LINT_TAG 4A1FB40BD6678444487487BD379378E03727C984BC607E71DC9C040835690E89
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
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

@Entity
@Table(name = "TCM_TRANSACTION")
public class TcmTransaction extends DomainBase {

    @Column(name = "LOT_CODE", length = 50)
    private String lotCode;
    @Column(name = "CONTAINER", length = 50)
    private String container;
    @Column(name = "INVENTORY_STATUS", length = 50)
    private String inventoryStatus;
    @Column(name = "TOOL_NUM", length = 50)
    private String toolNum;
    @Column(name = "PO_NUMBER", length = 50)
    private String poNumber;
    @Column(name = "PO_RELEASE_NUM")
    private Long poReleaseNum;
    @Column(name = "PO_LINE")
    private Long poLine;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    @Column(name = "DATE_OF_INVENTORY", length = 8)
    private Date dateOfInventory;
    @Column(name = "RECEIVED_BY", length = 50)
    private String receivedBy;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    @Column(name = "SHELF_LIFE_EXPIRATION_DATE", length = 8)
    private Date shelfLifeExpirationDate;
    @Column(name = "REQUALIFICATION_PERFORMED")
    private Long requalificationPerformed;
    @Column(name = "REMAINING_ROOM_MINUTES")
    private Long remainingRoomMinutes;
    @Column(name = "RECEIVER_NUMBER", length = 50)
    private String receiverNumber;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "DATE_RECEIVER_COMPLETED", length = 8)
    private Date dateReceiverCompleted;
    @Column(name = "INSPECTED_BY", length = 50)
    private String inspectedBy;
    @Column(name = "RECEIVER_DISPOSITION", length = 50)
    private String receiverDisposition;
    @Column(name = "CERTIFICATE_NUMBER", length = 50)
    private String certificateNumber;
    @Column(name = "PRE_RELEASE_NUMBER", length = 50)
    private String preReleaseNumber;
    @Column(name = "REVISED_BY", length = 50)
    private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_REVISED", length = 8)
    private Date dateRevised;
    @Column(name = "ALLOCATION_STATUS", length = 50)
    private String allocationStatus;
    @Column(name = "ROOM_TEMP_EXPIRATION", length = 8)
    private Date roomTemperatureExpirationDate;
    @Column(name = "STATUS_TYPE", length = 3)
    private String statusType;
    @Column(name = "INVENTORY_ITEM_NUMBER", nullable = false, length = 101)
    private String inventoryItemNumber;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "TCM_TRANSACTION_PK")
    private long tcmTransactionPk;
    @Column(name = "IN_DATE", length = 8)
    private Date inDate;
    @Column(name = "OUT_DATE", length = 8)
    private Date outDate;
    @Column(name = "LOCATION_CODE", length = 60)
    private String locationCode;
    @JsonProperty("RStatus")
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;
    @Column(name = "TRANSACTION_SN", nullable = false)
    private long transactionSn;
    @Column(name = "STORAGE_TYPE", length = 7)
    private String storageType;
    @Column(name = "LIFE_LIMIT_EXP_DATE", length = 8)
    private Date lifeLimitExpDate;
    @Column(name = "STOCK_ROOM_LOCATION", length = 25)
    private String stockRoomLocation;
    @Column(name = "PART_NUMBER", length = 50)
    private String partNumber;
    @Column(name = "WORK_ORDER", length = 50)
    private String workOrder;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    @Column(name = "SHELF_LIFE_WIP_EXPIRATION_DATE", length = 8)
    private Date shelfLifeWipExpirationDate;
    @Column(name = "REMAINING_CONTAINER_QTY")
    private BigDecimal remainingContainerQty;
    @Column(name = "REMAINING_HANDLING_LIFE_MINUTES")
    private Long remainingHandlingLifeMinutes;
    @Column(name = "HANDLING_LIFE_MINUTES")
    private Long handlingLifeMinutes;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    @Column(name = "HANDLING_LIFE_EXPIRATION_DATE", length = 8)
    private Date handlingLifeExpirationDate;

    public TcmTransaction() {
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

    public Long getPoReleaseNum() {
        return poReleaseNum;
    }

    public void setPoReleaseNum(Long poReleaseNum) {
        this.poReleaseNum = poReleaseNum;
    }

    public Long getPoLine() {
        return poLine;
    }

    public void setPoLine(Long poLine) {
        this.poLine = poLine;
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

    public Date getShelfLifeExpirationDate() {
        return shelfLifeExpirationDate;
    }

    public void setShelfLifeExpirationDate(Date shelfLifeExpirationDate) {
        this.shelfLifeExpirationDate = shelfLifeExpirationDate;
    }

    public Long getRequalificationPerformed() {
        return requalificationPerformed;
    }

    public void setRequalificationPerformed(Long requalificationPerformed) {
        this.requalificationPerformed = requalificationPerformed;
    }

    public Long getRemainingRoomMinutes() {
        return remainingRoomMinutes;
    }

    public void setRemainingRoomMinutes(Long remainingRoomMinutes) {
        this.remainingRoomMinutes = remainingRoomMinutes;
    }

    public String getReceiverNumber() {
        return receiverNumber;
    }

    public void setReceiverNumber(String receiverNumber) {
        this.receiverNumber = receiverNumber;
    }

    public Date getDateReceiverCompleted() {
        return dateReceiverCompleted;
    }

    public void setDateReceiverCompleted(Date dateReceiverCompleted) {
        this.dateReceiverCompleted = dateReceiverCompleted;
    }

    public String getInspectedBy() {
        return inspectedBy;
    }

    public void setInspectedBy(String inspectedBy) {
        this.inspectedBy = inspectedBy;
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

    public String getAllocationStatus() {
        return allocationStatus;
    }

    public void setAllocationStatus(String allocationStatus) {
        this.allocationStatus = allocationStatus;
    }

    public Date getRoomTemperatureExpirationDate() {
        return roomTemperatureExpirationDate;
    }

    public void setRoomTemperatureExpirationDate(Date roomTemperatureExpirationDate) {
        this.roomTemperatureExpirationDate = roomTemperatureExpirationDate;
    }

    public String getStatusType() {
        return statusType;
    }

    public void setStatusType(String statusType) {
        this.statusType = statusType;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getTcmTransactionPk() {
        return tcmTransactionPk;
    }

    public void setTcmTransactionPk(long tcmTransactionPk) {
        this.tcmTransactionPk = tcmTransactionPk;
    }

    public Date getInDate() {
        return inDate;
    }

    public void setInDate(Date inDate) {
        this.inDate = inDate;
    }

    public Date getOutDate() {
        return outDate;
    }

    public void setOutDate(Date outDate) {
        this.outDate = outDate;
    }

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public long getTransactionSn() {
        return transactionSn;
    }

    public void setTransactionSn(long transactionSn) {
        this.transactionSn = transactionSn;
    }
    
    public String getStorageType() {
        return storageType;
    }

    public void setStorageType(String storageType) {
        this.storageType = storageType;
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

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public Date getShelfLifeWipExpirationDate() {
        return shelfLifeWipExpirationDate;
    }

    public void setShelfLifeWipExpirationDate(Date shelfLifeWipExpirationDate) {
        this.shelfLifeWipExpirationDate = shelfLifeWipExpirationDate;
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

    public Long getHandlingLifeMinutes() {
        return handlingLifeMinutes;
    }

    public void setHandlingLifeMinutes(Long handlingLifeMinutes) {
        this.handlingLifeMinutes = handlingLifeMinutes;
    }

    public Date getHandlingLifeExpirationDate() {
        return handlingLifeExpirationDate;
    }

    public void setHandlingLifeExpirationDate(Date handlingLifeExpirationDate) {
        this.handlingLifeExpirationDate = handlingLifeExpirationDate;
    }
}