// LINT_TAG 34F12BD2B86695CBFC652809E531163D2134087CD9670699E7674A0C530BE261
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GManufacturingPlan;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class ManufacturingPlanListResponseDTO extends BaseDTO{
    private List<GManufacturingPlan> manufacturingPlanList;

    public void setManufacturingPlanList(List<GManufacturingPlan> manufacturingPlanList) {
        this.manufacturingPlanList = manufacturingPlanList;
    }

    public List<GManufacturingPlan> getManufacturingPlanList() {
        return manufacturingPlanList;
    }
}
