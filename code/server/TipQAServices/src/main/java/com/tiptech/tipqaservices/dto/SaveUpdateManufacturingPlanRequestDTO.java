// LINT_TAG 38C80EB5ED2A93A4D44866101D42E99200A9EAC9CE952886D3330C59E16AC5D0
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GManufacturingPlan;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class SaveUpdateManufacturingPlanRequestDTO extends BaseRequestDTO{
    private GManufacturingPlan manufacturingPlan;

    public void setManufacturingPlan(GManufacturingPlan manufacturingPlan) {
        this.manufacturingPlan = manufacturingPlan;
    }

    public GManufacturingPlan getManufacturingPlan() {
        return manufacturingPlan;
    }
}
