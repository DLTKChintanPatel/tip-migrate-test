// LINT_TAG E8D29934208DA7189E3E3E0C8780BB8F380E20886C53811702B2BA5067D2EA75
package com.tiptech.tipqaservices.dto;

public class SFEClockOnWOStepOrderStepOrderSub {
    private String workOrder;
    private long stepOrder;
    private Long stepOrderSub;

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }
}
