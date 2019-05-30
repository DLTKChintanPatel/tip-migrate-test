// LINT_TAG BE2F7A2C24B294580A3F34A814E93CE89E72E789400AD3B9C9369C9A2DAE4E06
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class TcmLabelDTO extends BaseRequestDTO{
    private String inventoryItemNumber;
    private String description;
    private String supplier;
    private String siteCode;
    private String partNumber;
    private String dateOfInventory;
    private String supplierLotCode;
    private String container;
    private Date materialExpirationDate;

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

    public Date getMaterialExpirationDate() {
        return materialExpirationDate;
    }

    public void setMaterialExpirationDate(Date materialExpirationDate) {
        this.materialExpirationDate = materialExpirationDate;
    }
}
