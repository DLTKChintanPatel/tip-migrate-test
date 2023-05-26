// LINT_TAG 725C7F47AD3DB43EF4A7CD8BBBBC894222F31E528B67B7DF1C92994ED639078C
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
    private List<Long> gSerialAssignPkList;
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

    public List<Long> getgSerialAssignPkList() { return gSerialAssignPkList; }

    public void setgSerialAssignPkList(List<Long> gSerialAssignPkList) { this.gSerialAssignPkList = gSerialAssignPkList; }

    public String getCopyAsHostForNonMatchingStepsFromHost() {
        return copyAsHostForNonMatchingStepsFromHost;
    }

    public void setCopyAsHostForNonMatchingStepsFromHost(String copyAsHostForNonMatchingStepsFromHost) {
        this.copyAsHostForNonMatchingStepsFromHost = copyAsHostForNonMatchingStepsFromHost;
    }
}
