// LINT_TAG 427A0475594A97293021C301F1AA003C8800823CABF06A3EB3A2E1816CBB19B0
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
