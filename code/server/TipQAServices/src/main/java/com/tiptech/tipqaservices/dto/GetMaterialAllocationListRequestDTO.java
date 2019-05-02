// LINT_TAG DFB957043739777DE4F704F78ED7271A5D613B14E5709A1200A4348A1CDBF19E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class GetMaterialAllocationListRequestDTO extends BaseRequestDTO{
    private String workOrder;

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getWorkOrder() {
        return workOrder;
    }
}
