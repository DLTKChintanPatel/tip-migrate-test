// LINT_TAG 4E65E1C1D4887BC218803E68AC4849886D08DD2595133F97FF4FE2565B4E1AEA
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
    private boolean activateOrInactivate;
    private boolean shopFloorHeaderTextUpdated;
    private String shopFloorHeaderText;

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

    public void setActivateOrInactivate(boolean activateOrInactivate) {
        this.activateOrInactivate = activateOrInactivate;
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

    public boolean isActivateOrInactivate() {
        return activateOrInactivate;
    }

    public boolean isShopFloorHeaderTextUpdated() {
        return shopFloorHeaderTextUpdated;
    }

    public void setShopFloorHeaderTextUpdated(boolean shopFloorHeaderTextUpdated) {
        this.shopFloorHeaderTextUpdated = shopFloorHeaderTextUpdated;
    }

    public String getShopFloorHeaderText() {
        return shopFloorHeaderText;
    }

    public void setShopFloorHeaderText(String shopFloorHeaderText) {
        this.shopFloorHeaderText = shopFloorHeaderText;
    }
}
