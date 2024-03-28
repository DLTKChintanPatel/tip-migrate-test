// LINT_TAG 5D0D60FD30BD697C023ACE2BEA0F69BA2917DF459A373B9EE1E1C0CE9EDEF65E

package com.tiptech.tipqadatamodel.dto;


public class BondingMaterialLabel {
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
    private String minimumWarmUpMinutes;
    private String roomTemperatureExpirationDate;
    private String receiverDisposition;
    private String inTransactionDate;
    private String outTransactionDate;
    private String dateReceiverCompleted;
    private String inspectedBy;
    private String shelfLifeExpirationDate;
    private String preReleaseNumber;
    private String certificateNumber;
    private String minDate;
    private String workOrder;
    private String poNumber;
    private String receiverNumber;
    private String dateOfManufacture;
    private String dateOfReceipt;
    private String roomLifeMinutes;
    private String materialHandlingMinutes;
    private String accumulatedTime;
    private String locationCode;
    private String transactionSN;
    private String comments;

    private String requalificationLimit;

    private String requalificationPerformed;

    private String inventoryStatus;

    private String allocationStatus;
    private String handlingLifeMinutes;
    private String handlingLifeExpirationDate;
    private String remainingQuantity;
    private String storageLifeExpirationDate;
    private String remainingHandlingLifeMinutes;

    private String remainingContainerQty;
    private String shelfLifeCalcDateTypeDisplayValue;


    public BondingMaterialLabel() {
    }

    public BondingMaterialLabel(String inventoryItemNumber, String date, String description, String container, String lotCode, String partNumber, String expirationDate, String manufacturer, String dateOfInventory, String qrCode, String minimumWarmUpMinutes, String roomTemperatureExpirationDate) {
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
        this.minimumWarmUpMinutes = minimumWarmUpMinutes;
        this.roomTemperatureExpirationDate = roomTemperatureExpirationDate;
    }



    public String getRemainingContainerQty() {
        return remainingContainerQty;
    }

    public void setRemainingContainerQty(String remainingContainerQty) {
        this.remainingContainerQty = remainingContainerQty;
    }

    public String getStorageLifeExpirationDate() {
        return storageLifeExpirationDate;
    }

    public void setStorageLifeExpirationDate(String storageLifeExpirationDate) {
        this.storageLifeExpirationDate = storageLifeExpirationDate;
    }

    public String getRemainingHandlingLifeMinutes() {
        return remainingHandlingLifeMinutes;
    }

    public void setRemainingHandlingLifeMinutes(String remainingHandlingLifeMinutes) {
        this.remainingHandlingLifeMinutes = remainingHandlingLifeMinutes;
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

    public String getMinimumWarmUpMinutes() {
        return minimumWarmUpMinutes;
    }

    public String getRoomTemperatureExpirationDate() {
        return roomTemperatureExpirationDate;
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

    public void setMinimumWarmUpMinutes(String minimumWarmUpMinutes) {
        this.minimumWarmUpMinutes = minimumWarmUpMinutes;
    }

    public void setRoomTemperatureExpirationDate(String roomTemperatureExpirationDate) {
        this.roomTemperatureExpirationDate = roomTemperatureExpirationDate;
    }

    public String getReceiverDisposition() {
        return receiverDisposition;
    }

    public String getInTransactionDate() {
        return inTransactionDate;
    }

    public String getOutTransactionDate() {
        return outTransactionDate;
    }

    public String getDateReceiverCompleted() {
        return dateReceiverCompleted;
    }

    public String getInspectedBy() {
        return inspectedBy;
    }

    public String getShelfLifeExpirationDate() {
        return shelfLifeExpirationDate;
    }

    public String getPreReleaseNumber() {
        return preReleaseNumber;
    }

    public void setReceiverDisposition(String receiverDisposition) {
        if (receiverDisposition == null){
            this.receiverDisposition = "null";
        }
        else{ 
            switch (receiverDisposition) {
                case "A":
                    this.receiverDisposition = "Accept";
                    break;
                case "O":
                    this.receiverDisposition = "Open";
                    break;
                case "R":
                    this.receiverDisposition = "Reject";
                    break;
                case "S":
                    this.receiverDisposition = "Scrap";
                    break;
                case "D":
                    this.receiverDisposition = "Destroyed in Test";
                    break;
                default:
                    this.receiverDisposition = "N/A";
                    break;
            }
        }
    }

    public void setInTransactionDate(String inTransactionDate) {
        this.inTransactionDate = inTransactionDate;
    }

    public void setOutTransactionDate(String outTransactionDate) {
        this.outTransactionDate = outTransactionDate;
    }

    public void setDateReceiverCompleted(String dateReceiverCompleted) {
        this.dateReceiverCompleted = dateReceiverCompleted;
    }

    public void setInspectedBy(String inspectedBy) {
        this.inspectedBy = inspectedBy;
    }

    public void setShelfLifeExpirationDate(String shelfLifeExpirationDate) {
        this.shelfLifeExpirationDate = shelfLifeExpirationDate;
    }

    public void setPreReleaseNumber(String preReleaseNumber) {
        this.preReleaseNumber = preReleaseNumber;
    }

    public String getCertificateNumber() {
        return certificateNumber;
    }

    public void setCertificateNumber(String certificateNumber) {
        this.certificateNumber = certificateNumber;
    }

    public String getMinDate() {
        return minDate;
    }

    public void setMinDate(String minDate) {
        this.minDate = minDate;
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

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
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

    public String getHandlingLifeMinutes() {
        return handlingLifeMinutes;
    }

    public void setHandlingLifeMinutes(String handlingLifeMinutes) {
        this.handlingLifeMinutes = handlingLifeMinutes;
    }

    public String getHandlingLifeExpirationDate() {
        return handlingLifeExpirationDate;
    }

    public void setHandlingLifeExpirationDate(String handlingLifeExpirationDate) {
        this.handlingLifeExpirationDate = handlingLifeExpirationDate;
    }

    public String getRemainingQuantity() {
        return remainingQuantity;
    }

    public void setRemainingQuantity(String remainingQuantity) {
        this.remainingQuantity = remainingQuantity;
    }

    public String getShelfLifeCalcDateTypeDisplayValue() {
        return shelfLifeCalcDateTypeDisplayValue;
    }

    public void setShelfLifeCalcDateTypeDisplayValue(String shelfLifeCalcDateTypeDisplayValue) {
        this.shelfLifeCalcDateTypeDisplayValue = shelfLifeCalcDateTypeDisplayValue;
    }
}
