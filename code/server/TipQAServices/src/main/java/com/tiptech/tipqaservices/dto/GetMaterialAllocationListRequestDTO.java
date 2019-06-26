// LINT_TAG 7BF92AB89EF6BA8BC0F6904BE2FE0447C56520AE09B74C280BE9FAA1F5837FC1
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class GetMaterialAllocationListRequestDTO extends BaseRequestDTO{
    private String workOrder;
    private Long elementId;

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
}
