// LINT_TAG 1AB76B41F2A0D31CA8E82D9F3A3269753A3FF64D731DA0BC33C936DED4E2974A
package com.tiptech.tipqadatamodel.dto;

public class DuplicateInventoryForSingleUseItemNumberResultDTO {
    //Material Allocation and Traceable Configuration
    private String workOrder;

    //Material Allocation
    private String workOrderPartNumber;
    private String inventoryItemPartNumber;

    //Traceable Configuration
    private String ulPartNumber;
    private String llSerialNumber;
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

    public String getLlSerialNumber() {
        return llSerialNumber;
    }

    public void setLlSerialNumber(String llSerialNumber) {
        this.llSerialNumber = llSerialNumber;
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