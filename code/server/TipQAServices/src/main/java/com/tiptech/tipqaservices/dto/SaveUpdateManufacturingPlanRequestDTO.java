// LINT_TAG EDA40FBAD9C162FE680B8A48157A9CA0C4A74C1EA03FEA93E14A8478C35C4E0B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GManufacturingPlan;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class SaveUpdateManufacturingPlanRequestDTO extends BaseRequestDTO{
    private GManufacturingPlan manufacturingPlan;
    private boolean changeCommentsUpdated;
    private String changeCommentsText;
    private boolean planCommentsUpdated;
    private String planCommentsText;
    private boolean setManufacturingPlanRequired;
    private String planningApprovalType;

    public void setManufacturingPlan(GManufacturingPlan manufacturingPlan) {
        this.manufacturingPlan = manufacturingPlan;
    }

    public void setChangeCommentsUpdated(boolean changeCommentsUpdated) {
        this.changeCommentsUpdated = changeCommentsUpdated;
    }

    public void setChangeCommentsText(String changeCommentsText) {
        this.changeCommentsText = changeCommentsText;
    }

    public void setPlanCommentsUpdated(boolean planCommentsUpdated) {
        this.planCommentsUpdated = planCommentsUpdated;
    }

    public void setPlanCommentsText(String planCommentsText) {
        this.planCommentsText = planCommentsText;
    }

    public void setSetManufacturingPlanRequired(boolean setManufacturingPlanRequired) {
        this.setManufacturingPlanRequired = setManufacturingPlanRequired;
    }

    public void setPlanningApprovalType(String planningApprovalType) {
        this.planningApprovalType = planningApprovalType;
    }

    public GManufacturingPlan getManufacturingPlan() {
        return manufacturingPlan;
    }

    public boolean isChangeCommentsUpdated() {
        return changeCommentsUpdated;
    }

    public String getChangeCommentsText() {
        return changeCommentsText;
    }

    public boolean isPlanCommentsUpdated() {
        return planCommentsUpdated;
    }

    public String getPlanCommentsText() {
        return planCommentsText;
    }

    public boolean isSetManufacturingPlanRequired() {
        return setManufacturingPlanRequired;
    }

    public String getPlanningApprovalType() {
        return planningApprovalType;
    }
}
