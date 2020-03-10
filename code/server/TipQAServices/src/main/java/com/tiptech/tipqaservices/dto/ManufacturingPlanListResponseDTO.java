// LINT_TAG 7ACEDDA1A843584BE6B39AC18D391CB67FF184960347916F679C40AFF3E1865E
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
