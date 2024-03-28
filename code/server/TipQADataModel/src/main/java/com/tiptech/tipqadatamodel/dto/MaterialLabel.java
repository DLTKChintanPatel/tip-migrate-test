// LINT_TAG 9A3BEE30AF9A6AF6BCA5FBA936027F1A9B281281ADBAA05E7627543128E618C8
package com.tiptech.tipqadatamodel.dto;

public class MaterialLabel {
    private String inventoryItemNumber;
    private String date;
    private String description;
    private String container;
    private String lotCode;
    private String partNumber;
    private String expirationDate;
    private String manufacturer;
    private String dateOfInventory;
    private String qrCode;
    private String remainingRoomMinutes;
    private String workOrder;
    private String poNumber;
    private String receiverNumber;
    private String dateOfManufacture;
    private String dateOfReceipt;
    private String roomLifeMinutes;
    private String materialHandlingMinutes;
    private String accumulatedTime;
    private String stockRoomLocation;
    private String transactionSN;
    private String comments;
    private String dateReceiverCompleted;

    private String requalificationLimit;

    private String requalificationPerformed;

    private String inventoryStatus;
    private String allocationStatus;
    private String storageLifeExpirationDate;
    private String remainingHandlingLifeMinutes;
    private String remainingContainerQty;
    private String handlingLifeMinutes;

    private String shelfLifeExpirationDate;
    private String shelfLifeCalcDateTypeDisplayValue;



    public MaterialLabel() {
    }

    public MaterialLabel(String inventoryItemNumber, String date, String description, String container, String lotCode, String partNumber, String expirationDate, String manufacturer, String dateOfInventory, String qrCode, String remainingRoomMinutes, String workOrder) {
        this.inventoryItemNumber = inventoryItemNumber;
        this.date = date;
        this.description = description;
        this.container = container;
        this.lotCode = lotCode;
        this.partNumber = partNumber;
        this.expirationDate = expirationDate;
        this.manufacturer = manufacturer;
        this.dateOfInventory = dateOfInventory;
        this.qrCode = qrCode;
        this.remainingRoomMinutes = remainingRoomMinutes;
        this.workOrder = workOrder;
    }


    public String getShelfLifeExpirationDate() {
        return shelfLifeExpirationDate;
    }

    public void setShelfLifeExpirationDate(String shelfLifeExpirationDate) {
        this.shelfLifeExpirationDate = shelfLifeExpirationDate;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public String getDate() {
        return date;
    }

    public String getDescription() {
        return description;
    }

    public String getContainer() {
        return container;
    }

    public String getLotCode() {
        return lotCode;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public String getExpirationDate() {
        return expirationDate;
    }

    public String getManufacturer() {
        return manufacturer;
    }

    public String getDateOfInventory() {
        return dateOfInventory;
    }

    public String getQrCode() {
        return qrCode;
    }

    public String getRemainingRoomMinutes() {
        return remainingRoomMinutes;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public void setContainer(String container) {
        this.container = container;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public void setExpirationDate(String expirationDate) {
        this.expirationDate = expirationDate;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    public void setDateOfInventory(String dateOfInventory) {
        this.dateOfInventory = dateOfInventory;
    }

    public void setQrCode(String qrCode) {
        this.qrCode = qrCode;
    }

    public void setRemainingRoomMinutes(String remainingRoomMinutes) {
        this.remainingRoomMinutes = remainingRoomMinutes;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public String getReceiverNumber() {
        return receiverNumber;
    }

    public void setReceiverNumber(String receiverNumber) {
        this.receiverNumber = receiverNumber;
    }

    public String getDateOfManufacture() {
        return dateOfManufacture;
    }

    public void setDateOfManufacture(String dateOfManufacture) {
        this.dateOfManufacture = dateOfManufacture;
    }

    public String getDateOfReceipt() {
        return dateOfReceipt;
    }

    public void setDateOfReceipt(String dateOfReceipt) {
        this.dateOfReceipt = dateOfReceipt;
    }

    public String getRoomLifeMinutes() {
        return roomLifeMinutes;
    }

    public void setRoomLifeMinutes(String roomLifeMinutes) {
        this.roomLifeMinutes = roomLifeMinutes;
    }

    public String getMaterialHandlingMinutes() {
        return materialHandlingMinutes;
    }

    public void setMaterialHandlingMinutes(String materialHandlingMinutes) {
        this.materialHandlingMinutes = materialHandlingMinutes;
    }

    public String getAccumulatedTime() {
        return accumulatedTime;
    }

    public void setAccumulatedTime(String accumulatedTime) {
        this.accumulatedTime = accumulatedTime;
    }

    public String getStockRoomLocation() {
        return stockRoomLocation;
    }

    public void setStockRoomLocation(String stockRoomLocation) {
        this.stockRoomLocation = stockRoomLocation;
    }

    public String getTransactionSN() {
        return transactionSN;
    }

    public void setTransactionSN(String transactionSN) {
        this.transactionSN = transactionSN;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }

    public String getDateReceiverCompleted() {
        return dateReceiverCompleted;
    }

    public void setDateReceiverCompleted(String dateReceiverCompleted) {
        this.dateReceiverCompleted = dateReceiverCompleted;
    }

    public String getRequalificationLimit() {
        return requalificationLimit;
    }

    public void setRequalificationLimit(String requalificationLimit) {
        this.requalificationLimit = requalificationLimit;
    }

    public String getRequalificationPerformed() {
        return requalificationPerformed;
    }

    public void setRequalificationPerformed(String requalificationPerformed) {
        this.requalificationPerformed = requalificationPerformed;
    }

    public String getInventoryStatus() {
        return inventoryStatus;
    }

    public void setInventoryStatus(String inventoryStatus) {
        this.inventoryStatus = inventoryStatus;
    }

    public String getAllocationStatus() {
        return allocationStatus;
    }

    public void setAllocationStatus(String allocationStatus) {
        this.allocationStatus = allocationStatus;
    }

    public void setStorageLifeExpirationDate(String storageLifeExpirationDate) {
        this.storageLifeExpirationDate = storageLifeExpirationDate;
    }


    public String getStorageLifeExpirationDate() {
        return storageLifeExpirationDate;
    }

    public String getRemainingHandlingLifeMinutes() {
        return remainingHandlingLifeMinutes;
    }

    public void setRemainingHandlingLifeMinutes(String remainingHandlingLifeMinutes) {
        this.remainingHandlingLifeMinutes = remainingHandlingLifeMinutes;
    }

    public String getRemainingContainerQty() {
        return remainingContainerQty;
    }

    public void setRemainingContainerQty(String remainingContainerQty) {
        this.remainingContainerQty = remainingContainerQty;
    }

    public String getHandlingLifeMinutes() {
        return handlingLifeMinutes;
    }

    public void setHandlingLifeMinutes(String handlingLifeMinutes) {
        this.handlingLifeMinutes = handlingLifeMinutes;
    }

    public String getShelfLifeCalcDateTypeDisplayValue() {
        return shelfLifeCalcDateTypeDisplayValue;
    }

    public void setShelfLifeCalcDateTypeDisplayValue(String shelfLifeCalcDateTypeDisplayValue) {
        this.shelfLifeCalcDateTypeDisplayValue = shelfLifeCalcDateTypeDisplayValue;
    }
}
