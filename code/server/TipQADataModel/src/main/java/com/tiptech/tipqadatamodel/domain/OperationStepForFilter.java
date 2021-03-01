// LINT_TAG FFB347B43DB34D8E4B374339D59F9BB7C7859BF445A4845C4A0B8D459F04C97F
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class OperationStepForFilter extends BaseRequestDTO {
    private  long stepOrder;
    private  Long stepOrderSub;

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
