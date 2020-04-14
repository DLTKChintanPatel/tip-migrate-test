// LINT_TAG 232DF877FE8719FD1A42A47C4A030E99D2182DEA3CE1EF9F83EEB49EF0613E0A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GetSfePriorityRequestDTO extends BaseRequestDTO {
    private String workOrder;

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }
}
