// LINT_TAG 76612E1D37A6388A068F6EFC014E28DD9BF1B789EC4DDD5F8B4BB0639868E748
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
