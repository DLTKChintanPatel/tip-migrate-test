// LINT_TAG 1A7D0A920AA097CAD25A4A717CBBCB07B6C533D0A3D03E071A9DC6DF616185CE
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
