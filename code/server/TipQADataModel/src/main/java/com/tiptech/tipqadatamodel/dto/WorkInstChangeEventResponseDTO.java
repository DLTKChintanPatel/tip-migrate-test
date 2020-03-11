// LINT_TAG E493784290419A6C791C7B2658C216B8173F630CF4DF459EDF9D13AF171C8989
package com.tiptech.tipqadatamodel.dto;

public class WorkInstChangeEventResponseDTO extends BaseDTO {
    private WorkOrderQueryResult workOrder;

    public WorkOrderQueryResult getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(WorkOrderQueryResult workOrder) {
        this.workOrder = workOrder;
    }
}
