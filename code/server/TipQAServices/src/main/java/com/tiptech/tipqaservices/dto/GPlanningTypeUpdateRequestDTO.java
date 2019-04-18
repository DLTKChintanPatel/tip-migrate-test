// LINT_TAG EF0F1F64872BE1055DCE91A9B5B3D78875E7674FC559FC78EAA7D1260DE57331

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GPlanningType;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class GPlanningTypeUpdateRequestDTO extends BaseRequestDTO{
    private GPlanningType gPlanningType;
    private boolean isNew;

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
}
