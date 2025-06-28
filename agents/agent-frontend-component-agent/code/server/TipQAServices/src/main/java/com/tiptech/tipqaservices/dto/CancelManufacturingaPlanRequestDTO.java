// LINT_TAG 8307CED4B1CF62D7FCC3EE35971A25E8300BE432ED1558D57A25716B58768C59
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GManufacturingPlan;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class CancelManufacturingaPlanRequestDTO extends BaseRequestDTO{
    private GManufacturingPlan manufacturingPlan;

    public void setManufacturingPlan(GManufacturingPlan manufacturingPlan) {
        this.manufacturingPlan = manufacturingPlan;
    }

    public GManufacturingPlan getManufacturingPlan() {
        return manufacturingPlan;
    }
}