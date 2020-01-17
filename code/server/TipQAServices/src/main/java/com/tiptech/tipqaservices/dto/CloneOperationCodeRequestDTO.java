// LINT_TAG 6C89DCEBBA702B5188E5FB2BD7AA48FF164FF5D769340AB0A903B89CCA7C876F
/*
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GManufacturingPlan;
import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.domain.GRouteOperationSteps;

/**
 *
 * @author Paul
 */
public class CloneOperationCodeRequestDTO {

    private String businessUnit;
    private String oldOperationCode;
    private GManufacturingPlan oldPlan;
    private GManufacturingPlan newPlan;
    private GRouteCode gRouteCode;
    private GRouteOperationSteps routeStep;

    public CloneOperationCodeRequestDTO() {
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOldOperationCode() {
        return oldOperationCode;
    }

    public void setOldOperationCode(String oldOperationCode) {
        this.oldOperationCode = oldOperationCode;
    }

    public Long getOldPlanNumber() {
        if(oldPlan != null) {
            return oldPlan.getPlanNumber();
        } else {
            return null;
        }
    }

    public Long getOldPlanRevision() {
        if(oldPlan != null) {
            return oldPlan.getPlanRevision();
        } else {
            return null;
        }
    }

    public GRouteCode getgRouteCode() {
        return gRouteCode;
    }

    public void setgRouteCode(GRouteCode gRouteCode) {
        this.gRouteCode = gRouteCode;
    }

    // convenience methods
    public Long getNewPlanNumber() {
        if(gRouteCode != null) {
            return gRouteCode.getPlanNumber();
        } else {
            return null;
        }
    }

    public Long getNewPlanRevision() {
        if(gRouteCode != null) {
            return gRouteCode.getPlanRevision();
        } else {
            return null;
        }
    }

    public String getNewPlanApprovalStatus() {
        if(gRouteCode != null) {
            return gRouteCode.getPlanApprovalStatus();
        } else {
            return null;
        }
    }

    public GManufacturingPlan getOldPlan() {
        return oldPlan;
    }

    public void setOldPlan(GManufacturingPlan oldPlan) {
        this.oldPlan = oldPlan;
    }

    public GManufacturingPlan getNewPlan() {
        return newPlan;
    }

    public void setNewPlan(GManufacturingPlan newPlan) {
        this.newPlan = newPlan;
    }

    public GRouteOperationSteps getRouteStep() {
        return routeStep;
    }

    public void setRouteStep(GRouteOperationSteps routeStep) {
        this.routeStep = routeStep;
    }

    public Long getStepOrder() {
        if(routeStep != null) {
            return routeStep.getStepOrder();
        } else {
            return null;
        }
    }

    public Long getStepOrderSub() {
        if(routeStep != null) {
            return routeStep.getStepOrderSub();
        } else {
            return null;
        }
    }
}
