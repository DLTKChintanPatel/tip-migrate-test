// LINT_TAG 480F336BDFB2EE6DA9ABF9BF19622D0DDE6B299F67CA351E923F5FE5F6C81006
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class AddMaterialAllocationToGridRequestDTO extends BaseRequestDTO{
    private String workOrder;
    private String inventoryItemNumber;
    private String partNumber;

    public String getWorkOrder() {
        return workOrder;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }
    
    
}
