// LINT_TAG FE2A56793E65855EE9A1CBE8B44551489C8D9DDF622F4789A26A0F525914F30E
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class WorkInstChangeEventResponseDTO extends BaseDTO {

    private WorkOrderQueryResult workOrder;
    private List<GWorkOrderOperationStepsDTO> opSteps;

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
}
