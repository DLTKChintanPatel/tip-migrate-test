// LINT_TAG D502D88A6DAC5F957205E9D7622F2165983EA4887F3627E6DB458C715BF993E8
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
}
