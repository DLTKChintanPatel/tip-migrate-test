// LINT_TAG 3A94B1D246B6C7E26F06690267ECA672D16F34FCA29408BD3364BBFB24E962E7

package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.domain.GPlanningType;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class GPlanningTypeUpdateRequestDTO extends BaseRequestDTO{
    @JsonProperty("gPlanningType")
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
