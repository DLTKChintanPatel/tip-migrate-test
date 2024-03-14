// LINT_TAG 4F1E96A12BDA221FF76ECC33D8D9832670F614A4B71B4EC23655DB5B41351B12

package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.domain.GPlanningType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class GPlanningTypeResponseDTO extends BaseDTO{
    @JsonProperty("gPlanningType")
    private GPlanningType gPlanningType;

    public GPlanningType getGPlanningType() {
        return gPlanningType;
    }

    public void setGPlanningType(GPlanningType gPlanningType) {
        this.gPlanningType = gPlanningType;
    }
}
