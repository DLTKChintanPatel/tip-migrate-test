// LINT_TAG 77F3FD7865A52165FA02B7AC7302724A2915DCDB7EA8E0B265445BCCCABE6B42
package com.tiptech.tipqadatamodel.dto;

public class WorkOrderAssociatedPlanResponseDTO extends BaseDTO {
    private WorkOrderManufacturingDTO mfgPlan;

    public WorkOrderManufacturingDTO getMfgPlan() {
        return mfgPlan;
    }

    public void setMfgPlan(WorkOrderManufacturingDTO mfgPlan) {
        this.mfgPlan = mfgPlan;
    }
}