// LINT_TAG E8948DAA64273306671F933B6CAD2ECCC8994B4C8E84E0EC5CD33D7A386BFDEA
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class UpdateOrSaveSfePriorityRequestDTO extends BaseRequestDTO {
    private String workOrder;
    private String priority;

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getPriority() {
        return priority;
    }

    public void setPriority(String priority) {
        this.priority = priority;
    }
}
