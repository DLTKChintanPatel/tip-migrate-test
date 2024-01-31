// LINT_TAG 8ACC2E7052C900D16F06FB59154E451E1D93860985FF335D60A6ACDE3B86449B

package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.domain.GPlanningType;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class GPlanningTypeUpdateRequestDTO extends BaseRequestDTO{
    private GPlanningType gPlanningType;
    private boolean isNew;
    @JsonProperty("isReactivating")
    private boolean isReactivating;

    public GPlanningType getGPlanningType() {
        return gPlanningType;
    }

    public void setGPlanningType(GPlanningType gPlanningType) {
        this.gPlanningType = gPlanningType;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public boolean isReactivating() {
        return isReactivating;
    }

    public void setReactivating(boolean reactivating) {
        this.isReactivating = reactivating;
    }
}
