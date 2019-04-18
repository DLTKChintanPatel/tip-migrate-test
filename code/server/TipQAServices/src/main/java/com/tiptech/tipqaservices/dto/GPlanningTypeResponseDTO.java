// LINT_TAG 131C1DE6C78985A794525683D307D91CC2DFF227713411BCD303400789C67088

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GPlanningType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class GPlanningTypeResponseDTO extends BaseDTO{
    private GPlanningType gPlanningType;

    public GPlanningType getGPlanningType() {
        return gPlanningType;
    }

    public void setGPlanningType(GPlanningType gPlanningType) {
        this.gPlanningType = gPlanningType;
    }
}
