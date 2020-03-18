// LINT_TAG 8457572AA47831E8763DAF4CE697BD1D961EC8EF5216E305A35552C469C5F74F
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;

import java.util.List;

public class WorkInstChangeEventResponseDTO extends BaseDTO {
    private WorkOrderQueryResult workOrder;
    private List<GWorkOrderOperationSteps> opSteps;

    public WorkOrderQueryResult getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(WorkOrderQueryResult workOrder) {
        this.workOrder = workOrder;
    }

    public List<GWorkOrderOperationSteps> getOpSteps() {
        return opSteps;
    }

    public void setOpSteps(List<GWorkOrderOperationSteps> opSteps) {
        this.opSteps = opSteps;
    }
}
