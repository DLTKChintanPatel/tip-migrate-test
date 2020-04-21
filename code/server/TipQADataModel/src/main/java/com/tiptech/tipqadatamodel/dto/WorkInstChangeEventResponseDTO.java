// LINT_TAG 3A02DE10A7A8844532118A9695AB8FA43341DF3E0A92AAFF7F558055A15A3960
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
