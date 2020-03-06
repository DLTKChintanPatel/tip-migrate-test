// LINT_TAG F6D382BC551E125456AA005B87D330B93B58787A1A89FFB692FB1AA3CEAC569A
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
