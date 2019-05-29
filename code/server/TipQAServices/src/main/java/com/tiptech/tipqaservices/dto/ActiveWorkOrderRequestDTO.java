// LINT_TAG FA1F9826B0757259060A0A6DFCA4ED452F5A3F9E101FFCFEE68D8862A040160B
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
