// LINT_TAG 5D4453386C072EDB6C258E626E9619B3945762D433A66475B0552DCDD9D9695A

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
}
