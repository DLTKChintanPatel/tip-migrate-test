// LINT_TAG B70F1E03E6531B72BBD6EFC1058814272883CD5F3CABD482CB1EDF1C32A96442

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GManufacturingPlan;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GPlanAppr;
import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class UpdateReadyForApprovalStatusResponseDTO extends BaseDTO{

    public UpdateReadyForApprovalStatusResponseDTO() {
    }
    
    private GManufacturingPlan gManufacturingPlanResponse;
    private GRouteCode gRouteCodeResponse;
    private GOperation gOperationResponse;
    private SnSpecInstructions snSpecInstructionsResponse;
    private GPlanAppr gPlanApprResponse;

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

   
}

