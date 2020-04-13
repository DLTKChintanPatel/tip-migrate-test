// LINT_TAG D1A5869E4C6FEAC85BFACBBA484F12C39EEE5FE9F67FE6D6DFAD0E6CD0172EC0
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
