// LINT_TAG 9B9D5FAC05717F43215EFF0D761277D2167B8772C08C72706F5A2B94C20ED922
package com.tiptech.tipqadatamodel.dto;

public class TcmLabelDTO extends BaseRequestDTO {
    private String inventoryItemNumber;
    private String description;
    private String supplier;
    private String supplierName;
    private String siteCode;
    private String partNumber;
    private String dateOfInventory;
    private String supplierLotCode;
    private String container;
    private String materialExpirationDate;
    private String remainingRoomMinutes;
    private String workOrder;
    private String poNumber;
    private String poLineNumber;
    private String receiverNumber;
    private String dateOfReceiptCompletion;
    private String storageLocation;
    private String requalificationLimit;
    private String requalificationPerformed;
    private String storageLifeExpirationDate;
    private String remainingHandlingLifeMinutes;
    private String remainingContainerQty;
    private String handlingLifeMinutes;
    private String shelfLifeCalcDateType;
    private String shelfLifeCalcDateTypeDisplayValue;

    public String getHandlingLifeMinutes() {
        return handlingLifeMinutes;
    }

    public void setHandlingLifeMinutes(String handlingLifeMinutes) {
        this.handlingLifeMinutes = handlingLifeMinutes;
    }

    public String getRemainingContainerQty() {
        return remainingContainerQty;
    }

    public void setRemainingContainerQty(String remainingContainerQty) {
        this.remainingContainerQty = remainingContainerQty;
    }

    public String getRemainingHandlingLifeMinutes() {
        return remainingHandlingLifeMinutes;
    }

    public void setRemainingHandlingLifeMinutes(String remainingHandlingLifeMinutes) {
        this.remainingHandlingLifeMinutes = remainingHandlingLifeMinutes;
    }

    public String getStorageLifeExpirationDate() {
        return storageLifeExpirationDate;
    }

    public void setStorageLifeExpirationDate(String storageLifeExpirationDate) {
        this.storageLifeExpirationDate = storageLifeExpirationDate;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getDateOfInventory() {
        return dateOfInventory;
    }

    public void setDateOfInventory(String dateOfInventory) {
        this.dateOfInventory = dateOfInventory;
    }

    public String getSupplierLotCode() {
        return supplierLotCode;
    }

    public void setSupplierLotCode(String supplierLotCode) {
        this.supplierLotCode = supplierLotCode;
    }

    public String getContainer() {
        return container;
    }

    public void setContainer(String container) {
        this.container = container;
    }

    public String getMaterialExpirationDate() {
        return materialExpirationDate;
    }

    public void setMaterialExpirationDate(String materialExpirationDate) {
        this.materialExpirationDate = materialExpirationDate;
    }

    public String getRemainingRoomMinutes() {
        return remainingRoomMinutes;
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

    public String getPoLineNumber() {
        return poLineNumber;
    }

    public void setPoLineNumber(String poLineNumber) {
        this.poLineNumber = poLineNumber;
    }

    public String getReceiverNumber() {
        return receiverNumber;
    }

    public void setReceiverNumber(String receiverNumber) {
        this.receiverNumber = receiverNumber;
    }

    public String getDateOfReceiptCompletion() {
        return dateOfReceiptCompletion;
    }

    public void setDateOfReceiptCompletion(String dateOfReceiptCompletion) {
        this.dateOfReceiptCompletion = dateOfReceiptCompletion;
    }

    public String getStorageLocation() {
        return storageLocation;
    }

    public void setStorageLocation(String storageLocation) {
        this.storageLocation = storageLocation;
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

    public String getShelfLifeCalcDateTypeDisplayValue() {
        return shelfLifeCalcDateTypeDisplayValue;
    }

    public void setShelfLifeCalcDateTypeDisplayValue(String shelfLifeCalcDateTypeDisplayValue) {
        this.shelfLifeCalcDateTypeDisplayValue = shelfLifeCalcDateTypeDisplayValue;
    }

    public String getShelfLifeCalcDateType() {
        return shelfLifeCalcDateType;
    }

    public void setShelfLifeCalcDateType(String shelfLifeCalcDateType) {
        this.shelfLifeCalcDateType = shelfLifeCalcDateType;
    }
}
