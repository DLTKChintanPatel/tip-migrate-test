// LINT_TAG 321253CAF0DFBFF79EED8422A9E5D22A49CFB3014F140FD4D8403C8E0F5A9A45
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.UpdateWorkOrderOperationStepsRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationRequestDTO;

public class WoOperationStepUpdateRequestDTO {
    UpdateWorkOrderOperationStepsRequestDTO workOrderOperationStep;
    WorkOrderOperationRequestDTO workOrderOperationRequest;

    public UpdateWorkOrderOperationStepsRequestDTO getWorkOrderOperationStep() {
        return workOrderOperationStep;
    }

    public void setWorkOrderOperationStep(UpdateWorkOrderOperationStepsRequestDTO workOrderOperationStep) {
        this.workOrderOperationStep = workOrderOperationStep;
    }

    public WorkOrderOperationRequestDTO getWorkOrderOperationRequest() {
        return workOrderOperationRequest;
    }

    public void setWorkOrderOperationRequest(WorkOrderOperationRequestDTO workOrderOperationRequest) {
        this.workOrderOperationRequest = workOrderOperationRequest;
    }
}
