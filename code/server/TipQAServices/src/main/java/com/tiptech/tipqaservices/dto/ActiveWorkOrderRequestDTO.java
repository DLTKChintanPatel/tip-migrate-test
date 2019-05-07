// LINT_TAG 144541FC97DCA27930CEAA0DB9EAC53D1DF9BFC8CB6647326A4762F54FD4B4B6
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
