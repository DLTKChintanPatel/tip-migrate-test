// LINT_TAG 53051014CA9E122DD3314D736DC359F58BA210DE9044D8E4AA5E648C5DF74E6B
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
