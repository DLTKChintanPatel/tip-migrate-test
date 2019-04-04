// LINT_TAG D9D1ED9CB8A92895EEBEB72CFA8706FE47727948CA71CA3D32BF480165F7991
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class ActiveWorkOrderResponseDTO extends BaseDTO{
    private GWorkOrders workOrder;

    public void setWorkOrder(GWorkOrders workOrder) {
        this.workOrder = workOrder;
    }

    public GWorkOrders getWorkOrder() {
        return workOrder;
    }
}
