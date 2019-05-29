// LINT_TAG 747548C82DA459EA2690A32C9698A2F11352C8F5C89B864D4CC3BB8229E528C5
package com.tiptech.tipqadatamodel.dto;

public class RequalificationDataRequestDTO extends BaseRequestDTO{
    private String inventoryItemNumber;

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }
}
