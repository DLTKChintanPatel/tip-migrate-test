// LINT_TAG C1363D029AF94A5CB0CBEA8271A2DFA9BA2CC14E77391152F610CA1180B1F3A8
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.MaterialAllocationWorkOrderDTO;


public class ActiveWorkOrderResponseDTO extends BaseDTO{
    private MaterialAllocationWorkOrderDTO workOrder;

    public void setWorkOrder(MaterialAllocationWorkOrderDTO workOrder) {
        this.workOrder = workOrder;
    }

    public MaterialAllocationWorkOrderDTO getWorkOrder() {
        return workOrder;
    }
}
