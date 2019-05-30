// LINT_TAG F54BA8421F0EF7BE12F0686A9F35105CD75B5C52EE740335A6A7C25C04D190D9
package com.tiptech.tipqadatamodel.dto;

public class TcmLabel {
    private String inventoryItemNumber;
    private String date;
    private String description;
    private String container;
    private String lotCode;
    private String partNumber;
    private String expirationDate;
    private String supplier;
    private String dateOfInventory;

    public TcmLabel() {
    }

    public TcmLabel(String inventoryItemNumber, String date, String description, String container, String lotCode, String partNumber, String expirationDate, String supplier, String dateOfInventory) {
        this.inventoryItemNumber = inventoryItemNumber;
        this.date = date;
        this.description = description;
        this.container = container;
        this.lotCode = lotCode;
        this.partNumber = partNumber;
        this.expirationDate = expirationDate;
        this.supplier = supplier;
        this.dateOfInventory = dateOfInventory;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getContainer() {
        return container;
    }

    public void setContainer(String container) {
        this.container = container;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getExpirationDate() {
        return expirationDate;
    }

    public void setExpirationDate(String expirationDate) {
        this.expirationDate = expirationDate;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getDateOfInventory() {
        return dateOfInventory;
    }

    public void setDateOfInventory(String dateOfInventory) {
        this.dateOfInventory = dateOfInventory;
    }
}
