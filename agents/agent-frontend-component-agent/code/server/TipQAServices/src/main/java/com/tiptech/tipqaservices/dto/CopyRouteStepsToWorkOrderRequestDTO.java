// LINT_TAG E2A3F93B95930199709E69413FAE150FA9B282FBEB0834DA62EC99FD39DEEE7C
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GRouteOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class CopyRouteStepsToWorkOrderRequestDTO extends BaseRequestDTO {
    private GWorkOrders workOrder;
    private List<GRouteOperationSteps> routeStepsToCopy;

    public GWorkOrders getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(GWorkOrders workOrder) {
        this.workOrder = workOrder;
    }

    public List<GRouteOperationSteps> getRouteStepsToCopy() {
        return routeStepsToCopy;
    }

    public void setRouteStepsToCopy(List<GRouteOperationSteps> routeStepsToCopy) {
        this.routeStepsToCopy = routeStepsToCopy;
    }
}
