// LINT_TAG 63E7C62172691A6CE2FB6EDAAFFFE4FD4F5CC37C9A60115F0173925E62541EDE
package com.tiptech.tipqadatamodel.dto;

public class DuplicateInventoryForSingleUseItemNumberResultDTO {
    //Material Allocation and Traceable Configuration
    private String workOrder;

    //Material Allocation
    private String workOrderPartNumber;
    private String inventoryItemPartNumber;

    //Traceable Configuration
    private String ulPartNumber;
    private String ulSerialNumber;
    private String lotCode;
    private String inventoryItemNumber;

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getWorkOrderPartNumber() {
        return workOrderPartNumber;
    }

    public void setWorkOrderPartNumber(String workOrderPartNumber) {
        this.workOrderPartNumber = workOrderPartNumber;
    }

    public String getInventoryItemPartNumber() {
        return inventoryItemPartNumber;
    }

    public void setInventoryItemPartNumber(String inventoryItemPartNumber) {
        this.inventoryItemPartNumber = inventoryItemPartNumber;
    }

    public String getUlPartNumber() {
        return ulPartNumber;
    }

    public void setUlPartNumber(String ulPartNumber) {
        this.ulPartNumber = ulPartNumber;
    }

    public String getUlSerialNumber() {
        return ulSerialNumber;
    }

    public void setUlSerialNumber(String ulSerialNumber) {
        this.ulSerialNumber = ulSerialNumber;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }
}