// LINT_TAG 2160EAC4A64DF288C9BA6C21F7114CF70D1152A07DB9E2505F724907DB23B6D6
package com.tiptech.tipqadatamodel.dto;

public class TcmLabelDTO extends BaseRequestDTO{
    private String inventoryItemNumber;
    private String description;
    private String supplier;
    private String siteCode;
    private String partNumber;
    private String dateOfInventory;
    private String supplierLotCode;
    private String container;
    private String materialExpirationDate;
    private String remainingRoomMinutes;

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
}
