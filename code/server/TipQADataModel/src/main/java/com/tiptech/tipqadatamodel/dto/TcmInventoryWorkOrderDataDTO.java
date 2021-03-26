// LINT_TAG A162C33D11367C24CCE686DD08CC179E29609BC5CE70787379D6C331C7ABBB98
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
