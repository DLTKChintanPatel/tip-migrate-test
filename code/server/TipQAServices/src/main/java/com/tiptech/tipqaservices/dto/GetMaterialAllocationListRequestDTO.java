// LINT_TAG 2D6852E3FA13E36A13B812BBE45297BC68395535D78414E5EEC545814C6E3BFD
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class GetMaterialAllocationListRequestDTO extends BaseRequestDTO{
    private String workOrder;
    private Long elementId;
    private String inventoryItemNumber;

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public Long getElementId() {
        return elementId;
    }

    public void setElementId(Long elementId) {
        this.elementId = elementId;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }
}
