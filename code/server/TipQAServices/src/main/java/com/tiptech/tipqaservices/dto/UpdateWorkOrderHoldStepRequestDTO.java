// LINT_TAG 25BDE0C7829A1F91C2EB7D8CF180660CCDBD57C52B69B3E51F189B2ED5945D47
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class UpdateWorkOrderHoldStepRequestDTO extends BaseRequestDTO {
    private String workOrder;
    private Long holdStepOrder;
    private Long holdStepOrderSub;

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public Long getHoldStepOrder() {
        return holdStepOrder;
    }

    public void setHoldStepOrder(Long holdStepOrder) {
        this.holdStepOrder = holdStepOrder;
    }

    public Long getHoldStepOrderSub() {
        return holdStepOrderSub;
    }

    public void setHoldStepOrderSub(Long holdStepOrderSub) {
        this.holdStepOrderSub = holdStepOrderSub;
    }
}
