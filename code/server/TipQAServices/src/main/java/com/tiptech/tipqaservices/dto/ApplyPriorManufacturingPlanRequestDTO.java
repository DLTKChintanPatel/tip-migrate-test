// LINT_TAG 6D10E0184569B58E82633FD8475DEC282C4F86AE72417954FBA0B0F16C4D772A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GManufacturingPlan;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;


public class ApplyPriorManufacturingPlanRequestDTO extends BaseRequestDTO{
    private GManufacturingPlan manufacturingPlan;
    private List<String> workOrders;

    public void setManufacturingPlan(GManufacturingPlan manufacturingPlan) {
        this.manufacturingPlan = manufacturingPlan;
    }

    public void setWorkOrders(List<String> workOrders) {
        this.workOrders = workOrders;
    }

    public GManufacturingPlan getManufacturingPlan() {
        return manufacturingPlan;
    }

    public List<String> getWorkOrders() {
        return workOrders;
    }
}
