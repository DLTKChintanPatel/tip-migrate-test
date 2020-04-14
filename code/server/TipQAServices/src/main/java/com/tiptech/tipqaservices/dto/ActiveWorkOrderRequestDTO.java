// LINT_TAG 492282329B8DB01955DA5E2B6E31659CE001592EAE39D0B77FBF8A62C46436A6
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class ActiveWorkOrderRequestDTO extends BaseRequestDTO {

    private String workOrder;

    public ActiveWorkOrderRequestDTO() {
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getWorkOrder() {
        return workOrder;
    }
}
