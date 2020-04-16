// LINT_TAG C63841D30A7BE561FB44FDB76F055C07A5C54F00244BE0A89A564DC434DE801E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class ActiveWorkOrderRequestDTO extends BaseRequestDTO {

    private String workOrder;

    public ActiveWorkOrderRequestDTO() {
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getWorkOrder() {
        return workOrder;
    }
}
