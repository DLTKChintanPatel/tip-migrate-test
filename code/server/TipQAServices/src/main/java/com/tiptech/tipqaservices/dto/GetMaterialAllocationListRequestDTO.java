// LINT_TAG 2E43F00626593351847055171DEE16FDA73C5AFA44DEDE18A45A853E791F8C24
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
