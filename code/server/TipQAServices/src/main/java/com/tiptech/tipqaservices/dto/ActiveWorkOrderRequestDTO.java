// LINT_TAG 6FF3B343C41A9B71F1F9C103A82F7C3C6885393E4E15CBCEF90143D2933DD069
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class ActiveWorkOrderRequestDTO extends BaseRequestDTO{
    private String workOrder;

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getWorkOrder() {
        return workOrder;
    }
}
