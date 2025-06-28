// LINT_TAG CC4E2F686036AD5F5F1084D0A79E9A52BE2FE2D22D8EEF75DC0F589A6A03ADBC
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GWorkOrders;

import java.util.List;

public class WorkInstChangeEventResponseDTO extends BaseDTO {

    private WorkOrderQueryResult workOrder;
    private List<GWorkOrderOperationStepsDTO> opSteps;
    private List<GWorkOrders> approvedWorkOrders;

    public WorkInstChangeEventResponseDTO() {
    }

    public WorkOrderQueryResult getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(WorkOrderQueryResult workOrder) {
        this.workOrder = workOrder;
    }

    public List<GWorkOrderOperationStepsDTO> getOpSteps() {
        return opSteps;
    }

    public void setOpSteps(List<GWorkOrderOperationStepsDTO> opSteps) {
        this.opSteps = opSteps;
    }

    public List<GWorkOrders> getApprovedWorkOrders() {
        return approvedWorkOrders;
    }

    public void setApprovedWorkOrders(List<GWorkOrders> approvedWorkOrders) {
        this.approvedWorkOrders = approvedWorkOrders;
    }
}
