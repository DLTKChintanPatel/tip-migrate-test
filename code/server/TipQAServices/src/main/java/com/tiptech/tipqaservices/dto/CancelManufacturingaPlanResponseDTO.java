// LINT_TAG AD366BF19A44900AF280A54F8E91C026D04404D47F7E8334BEE7063B2BDB12E5
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ManufacturingPlanDTO;

import java.util.List;


public class CancelManufacturingaPlanResponseDTO extends BaseDTO{
    private ManufacturingPlanDTO manufacturingPlan;
    private List<String> workOrderList;

    public void setManufacturingPlan(ManufacturingPlanDTO manufacturingPlan) {
        this.manufacturingPlan = manufacturingPlan;
    }

    public ManufacturingPlanDTO getManufacturingPlan() {
        return manufacturingPlan;
    }

    public List<String> getWorkOrderList() {
        return workOrderList;
    }

    public void setWorkOrderList(List<String> workOrderList) {
        this.workOrderList = workOrderList;
    }
}
