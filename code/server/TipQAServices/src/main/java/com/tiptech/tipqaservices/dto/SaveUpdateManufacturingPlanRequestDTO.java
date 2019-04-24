// LINT_TAG 38C80EB5ED2A93A4D44866101D42E99200A9EAC9CE952886D3330C59E16AC5D0
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GManufacturingPlan;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class SaveUpdateManufacturingPlanRequestDTO extends BaseRequestDTO{
    private GManufacturingPlan manufacturingPlan;
    private boolean changeCommentsUpdated;
    private String changeCommentsText;
    private boolean planCommentsUpdated;
    private String planCommentsText;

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
}
