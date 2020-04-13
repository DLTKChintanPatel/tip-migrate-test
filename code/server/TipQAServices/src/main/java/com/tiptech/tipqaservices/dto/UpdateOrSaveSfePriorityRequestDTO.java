// LINT_TAG 1D4A24202E2BA0EF6AA7940D851A9816627AAA5ED3306F0C939706035EF28FDF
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
