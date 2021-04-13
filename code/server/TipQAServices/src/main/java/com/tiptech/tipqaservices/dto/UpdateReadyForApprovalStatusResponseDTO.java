// LINT_TAG 2244FF4B729D8ECB4434E6B9E85BC807CD5866883D8D1C6043E4EA9E3CE6BD4C

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GManufacturingPlan;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GPlanAppr;
import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationStepModifiedResponseDTO;

import java.util.List;

public class UpdateReadyForApprovalStatusResponseDTO extends BaseDTO{

    public UpdateReadyForApprovalStatusResponseDTO() {
    }
    
    private GManufacturingPlan gManufacturingPlanResponse;
    private GRouteCode gRouteCodeResponse;
    private GOperation gOperationResponse;
    private SnSpecInstructions snSpecInstructionsResponse;
    private GPlanAppr gPlanApprResponse;
    private GWorkOrders gWorkOrderResponse;
    private List<String> opCodesNotInRouting;
    private List<GWorkOrders> updatedChildWorkOrders;
    private List<WorkOrderOperationStepModifiedResponseDTO> stepsChangedUnderLatestChangeEvent;

    private List<String> workOrderList;

    public GManufacturingPlan getgManufacturingPlanResponse() {
        return gManufacturingPlanResponse;
    }

    public void setgManufacturingPlanResponse(GManufacturingPlan gManufacturingPlanResponse) {
        this.gManufacturingPlanResponse = gManufacturingPlanResponse;
    }

    public GRouteCode getgRouteCodeResponse() {
        return gRouteCodeResponse;
    }

    public void setgRouteCodeResponse(GRouteCode gRouteCodeResponse) {
        this.gRouteCodeResponse = gRouteCodeResponse;
    }

    public GOperation getgOperationResponse() {
        return gOperationResponse;
    }

    public void setgOperationResponse(GOperation gOperationResponse) {
        this.gOperationResponse = gOperationResponse;
    }

    public SnSpecInstructions getSnSpecInstructionsResponse() {
        return snSpecInstructionsResponse;
    }

    public void setSnSpecInstructionsResponse(SnSpecInstructions snSpecInstructionsResponse) {
        this.snSpecInstructionsResponse = snSpecInstructionsResponse;
    }

    public GPlanAppr getgPlanApprResponse() {
        return gPlanApprResponse;
    }

    public void setgPlanApprResponse(GPlanAppr gPlanApprResponse) {
        this.gPlanApprResponse = gPlanApprResponse;
    }

    public GWorkOrders getgWorkOrderResponse() {
        return gWorkOrderResponse;
    }

    public void setgWorkOrderResponse(GWorkOrders gWorkOrderResponse) {
        this.gWorkOrderResponse = gWorkOrderResponse;
    }

    public List<String> getOpCodesNotInRouting() {
        return opCodesNotInRouting;
    }

    public void setOpCodesNotInRouting(List<String> opCodesNotInRouting) {
        this.opCodesNotInRouting = opCodesNotInRouting;
    }

    public List<String> getWorkOrderList() {
        return workOrderList;
    }

    public void setWorkOrderList(List<String> workOrderList) {
        this.workOrderList = workOrderList;
    }

    public List<GWorkOrders> getUpdatedChildWorkOrders() {
        return updatedChildWorkOrders;
    }

    public void setUpdatedChildWorkOrders(List<GWorkOrders> updatedChildWorkOrders) {
        this.updatedChildWorkOrders = updatedChildWorkOrders;
    }

    public List<WorkOrderOperationStepModifiedResponseDTO> getStepsChangedUnderLatestChangeEvent() {
        return stepsChangedUnderLatestChangeEvent;
    }

    public void setStepsChangedUnderLatestChangeEvent(List<WorkOrderOperationStepModifiedResponseDTO> stepsChangedUnderLatestChangeEvent) {
        this.stepsChangedUnderLatestChangeEvent = stepsChangedUnderLatestChangeEvent;
    }
}

