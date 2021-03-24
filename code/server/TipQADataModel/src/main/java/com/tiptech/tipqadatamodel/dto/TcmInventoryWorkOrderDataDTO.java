// LINT_TAG 35989C46C7DEC7D81B68D51B57B4169C261EDBB99E5F878A3F6D1A61BA985725
package com.tiptech.tipqadatamodel.dto;

public class TcmInventoryWorkOrderDataDTO {
    private String partNumber;
    private String workOrder;
    private String inventoryItemNumber;
    private String businessUnit;

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
