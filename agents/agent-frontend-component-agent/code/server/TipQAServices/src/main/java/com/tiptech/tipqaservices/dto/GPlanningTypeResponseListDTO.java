// LINT_TAG E5EB07D961CEE942AB3C0907B53B8C61D2A43B2C1BCFF430921DE1E1983F72FC
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GPlanningType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class GPlanningTypeResponseListDTO extends BaseDTO{
    List<GPlanningType> gPlanningTypeList;

    public List<GPlanningType> getGPlanningTypeList() {
        return gPlanningTypeList;
    }

    public void setGPlanningTypeList(List<GPlanningType> gPlanningTypeList) {
        this.gPlanningTypeList = gPlanningTypeList;
    }
    
}
