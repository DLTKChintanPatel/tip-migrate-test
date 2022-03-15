// LINT_TAG CF951E2C44C812B6D29A6ECA0BF84BB71D1808077C30A1C5703AA64F2A5F367B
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
    private List<GRouteOperationSteps> initRouteStepsToCopy;
    private List<GWorkOrderOperationSteps> woStepsToCopy;
    private List<GWorkOrderOperationSteps> initWoStepsToCopy;
    private String copyAsHostForNonMatchingStepsFromHost;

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

    public List<GRouteOperationSteps> getInitRouteStepsToCopy() {
        return initRouteStepsToCopy;
    }

    public void setInitRouteStepsToCopy(List<GRouteOperationSteps> initRouteStepsToCopy) {
        this.initRouteStepsToCopy = initRouteStepsToCopy;
    }

    public List<GWorkOrderOperationSteps> getWoStepsToCopy() {
        return woStepsToCopy;
    }

    public void setWoStepsToCopy(List<GWorkOrderOperationSteps> woStepsToCopy) {
        this.woStepsToCopy = woStepsToCopy;
    }

    public List<GWorkOrderOperationSteps> getInitWoStepsToCopy() {
        return initWoStepsToCopy;
    }

    public void setInitWoStepsToCopy(List<GWorkOrderOperationSteps> initWoStepsToCopy) {
        this.initWoStepsToCopy = initWoStepsToCopy;
    }

    public String getCopyAsHostForNonMatchingStepsFromHost() {
        return copyAsHostForNonMatchingStepsFromHost;
    }

    public void setCopyAsHostForNonMatchingStepsFromHost(String copyAsHostForNonMatchingStepsFromHost) {
        this.copyAsHostForNonMatchingStepsFromHost = copyAsHostForNonMatchingStepsFromHost;
    }
}
