// LINT_TAG CA9F1B2DDA8E87242DE4376C9D45D699797A66B12B7C2DECAD590F4467E122CC

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GManufacturingPlan;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GPlanAppr;
import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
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
}

