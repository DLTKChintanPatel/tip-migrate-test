// LINT_TAG 3E82A4584B2D2B40D8C34ED9A7BC0EE7D48EF799D5C9ACA2356B999BEDD8EBB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ManufacturingPlanDTO;


public class CancelManufacturingaPlanResponseDTO extends BaseDTO{
    private ManufacturingPlanDTO manufacturingPlan;

    public void setManufacturingPlan(ManufacturingPlanDTO manufacturingPlan) {
        this.manufacturingPlan = manufacturingPlan;
    }

    public ManufacturingPlanDTO getManufacturingPlan() {
        return manufacturingPlan;
    }
}
