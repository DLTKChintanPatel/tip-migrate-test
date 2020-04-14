// LINT_TAG 4FDCD067D0451E38B9A4822682D913DFAC0F1FE3034C8FD72448D8052A5BD5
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
