// LINT_TAG 45E3641912C705CB91D34B832F5EDC8A6C22E9AB2160FC60B2E659E83565AF35

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GManufacturingPlan;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class SavePlanApprovalCommentsRequestDTO extends BaseRequestDTO{
    private String approvalDescription;
    private String planItem;
    private GOperation gOperation;
    private SnSpecInstructions snSpecInstructions;
    private GRouteCode gRouteCode;
    private GManufacturingPlan gManufacturingPlan;

    public String getApprovalDescription() {
        return approvalDescription;
    }

    public void setApprovalDescription(String approvalDescription) {
        this.approvalDescription = approvalDescription;
    }

    public String getPlanItem() {
        return planItem;
    }

    public void setPlanItem(String planItem) {
        this.planItem = planItem;
    }

    public GOperation getgOperation() {
        return gOperation;
    }

    public void setgOperation(GOperation gOperation) {
        this.gOperation = gOperation;
    }

    public SnSpecInstructions getSnSpecInstructions() {
        return snSpecInstructions;
    }

    public void setSnSpecInstructions(SnSpecInstructions snSpecInstructions) {
        this.snSpecInstructions = snSpecInstructions;
    }

    public GRouteCode getgRouteCode() {
        return gRouteCode;
    }

    public void setgRouteCode(GRouteCode gRouteCode) {
        this.gRouteCode = gRouteCode;
    }

    public GManufacturingPlan getgManufacturingPlan() {
        return gManufacturingPlan;
    }

    public void setgManufacturingPlan(GManufacturingPlan gManufacturingPlan) {
        this.gManufacturingPlan = gManufacturingPlan;
    }
    
}
