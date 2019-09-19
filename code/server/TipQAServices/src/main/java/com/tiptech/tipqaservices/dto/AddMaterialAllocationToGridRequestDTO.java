// LINT_TAG 508850B9F31EB55656A2087FE2732688D7300A0A1FE74D850477B692B009B7AA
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
