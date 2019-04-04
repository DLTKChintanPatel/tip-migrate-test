// LINT_TAG 57904A7E1324C21E13914654F96C5C25931F6D1C611322F12EFD3CAAE00995D9
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class AddMaterialAllocationToGridRequestDTO extends BaseRequestDTO{
    private String workOrder;
    private String inventoryItemNumber;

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
}
