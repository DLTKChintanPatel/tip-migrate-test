// LINT_TAG CC9D10864B4DAFCA1CE70BB9C5EC009A4AEE77A60178A9814279B2C0F9EC264E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GetWorkOrderOperationStepsForMassUpdateRequestDTO extends BaseRequestDTO{
    private String workOrder;
    private String operationCode;
    private String stepOrder;
    private String stepOrderSub;
    private long routeRev;
    private boolean fromRoutingScreen;

    public boolean isFromRoutingScreen() {
        return fromRoutingScreen;
    }

    public void setFromRoutingScreen(boolean fromRoutingScreen) {
        this.fromRoutingScreen = fromRoutingScreen;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(String stepOrder) {
        this.stepOrder = stepOrder;
    }

    public String getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(String stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public long getRouteRev() {
        return routeRev;
    }

    public void setRouteRev(long routeRev) {
        this.routeRev = routeRev;
    }

    public GetWorkOrderOperationStepsForMassUpdateRequestDTO() {
    }
}
