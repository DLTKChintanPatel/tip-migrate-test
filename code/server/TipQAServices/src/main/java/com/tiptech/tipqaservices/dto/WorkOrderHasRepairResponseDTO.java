package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class WorkOrderHasRepairResponseDTO extends BaseDTO {
    private Boolean hasRepairOrder;

    public Boolean getHasRepairOrder() {
        return hasRepairOrder;
    }

    public void setHasRepairOrder(Boolean hasRepairOrder) {
        this.hasRepairOrder = hasRepairOrder;
    }
    
}
