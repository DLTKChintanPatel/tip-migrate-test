package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GManufacturingPlan;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ManufacturingPlanDTO;

import java.util.List;

public class ManufacturingPlanResponseDTO extends BaseDTO {
    private GManufacturingPlan gManufacturingPlan;

    public GManufacturingPlan getgManufacturingPlan() {
        return gManufacturingPlan;
    }

    public void setgManufacturingPlan(GManufacturingPlan gManufacturingPlan) {
        this.gManufacturingPlan = gManufacturingPlan;
    }
}
