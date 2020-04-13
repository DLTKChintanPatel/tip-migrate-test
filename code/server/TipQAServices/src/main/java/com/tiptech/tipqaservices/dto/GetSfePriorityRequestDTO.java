// LINT_TAG D61F3C2C92BF856408CD0F46D159BA7FEF9DC14817024D3F2C281B0529AF4A70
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
