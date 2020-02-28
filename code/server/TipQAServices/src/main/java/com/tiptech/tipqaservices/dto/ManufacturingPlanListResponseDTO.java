// LINT_TAG 51B8E2F05365CBB8546370F11818EFC1EEF854322EAC190530356293A5868B24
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
