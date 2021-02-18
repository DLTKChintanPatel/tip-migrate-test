// LINT_TAG FA65DF8C0F9D1EF782AFFF9A4CADFFBA40E95B345106B0F66EAB8C2F70019642
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GRouteOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class CopyStepsToWorkOrderRequestDTO extends BaseRequestDTO {
    private GWorkOrders workOrder;
    private String copyStepsFrom;
    private List<GRouteOperationSteps> routeStepsToCopy;
    private List<GWorkOrderOperationSteps> woStepsToCopy;

    public GWorkOrders getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(GWorkOrders workOrder) {
        this.workOrder = workOrder;
    }

    public String getCopyStepsFrom() {
        return copyStepsFrom;
    }

    public void setCopyStepsFrom(String copyStepsFrom) {
        this.copyStepsFrom = copyStepsFrom;
    }

    public List<GRouteOperationSteps> getRouteStepsToCopy() {
        return routeStepsToCopy;
    }

    public void setRouteStepsToCopy(List<GRouteOperationSteps> routeStepsToCopy) {
        this.routeStepsToCopy = routeStepsToCopy;
    }

    public List<GWorkOrderOperationSteps> getWoStepsToCopy() {
        return woStepsToCopy;
    }

    public void setWoStepsToCopy(List<GWorkOrderOperationSteps> woStepsToCopy) {
        this.woStepsToCopy = woStepsToCopy;
    }
}
