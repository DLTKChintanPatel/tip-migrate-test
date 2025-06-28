// LINT_TAG A93EBADC9532028A5A2B424D3A798A8DE20470E44C6F14241A2155ADA9CEDF48
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ManufacturingPlanDTO;


public class SaveUpdateManufacturingPlanResponseDTO extends BaseDTO{
    private ManufacturingPlanDTO manufacturingPlan;

    public void setManufacturingPlan(ManufacturingPlanDTO manufacturingPlan) {
        this.manufacturingPlan = manufacturingPlan;
    }

    public ManufacturingPlanDTO getManufacturingPlan() {
        return manufacturingPlan;
    }
}
