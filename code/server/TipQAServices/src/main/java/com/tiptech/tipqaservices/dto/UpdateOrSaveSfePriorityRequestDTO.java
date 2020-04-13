// LINT_TAG F9781662489F21835F1652374121676BB6E87512983303DE5F8DF6225858E405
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
