// LINT_TAG FD1A16E6C970E7D30293F4FD888D1A5EEDAD88B68CF17D71E63FF65C8C9ED8F9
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
    private String workOrder;
    private String poNumber;
    private String poLineNumber;
    private String receiverNumber;
    private String dateOfReceiptCompletion;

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
}
