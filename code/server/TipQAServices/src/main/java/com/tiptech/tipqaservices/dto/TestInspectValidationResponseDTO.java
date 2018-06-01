//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationsResponseDTO;
import java.util.List;

public class TestInspectValidationResponseDTO extends BaseDTO {
    
    private boolean validated;
    private boolean askToContinue;
    private boolean createNc;
    private List<String> failedSerialNumList;
    private List<WorkOrderOperationsResponseDTO> workOrderOperationsList;
    private boolean toolsValidationFail;

    public boolean getValidated() {
        return validated;
    }

    public void setValidated(boolean validated) {
        this.validated = validated;
    }

    public boolean isAskToContinue() {
        return askToContinue;
    }

    public void setAskToContinue(boolean askToContinue) {
        this.askToContinue = askToContinue;
    }

    public boolean isCreateNc() {
        return createNc;
    }

    public void setCreateNc(boolean createNc) {
        this.createNc = createNc;
    }

    public List<String> getFailedSerialNumList() {
        return failedSerialNumList;
    }

    public void setFailedSerialNumList(List<String> failedSerialNumList) {
        this.failedSerialNumList = failedSerialNumList;
    }

    public List<WorkOrderOperationsResponseDTO> getWorkOrderOperationsList() {
        return workOrderOperationsList;
    }

    public void setWorkOrderOperationsList(List<WorkOrderOperationsResponseDTO> workOrderOperationsList) {
        this.workOrderOperationsList = workOrderOperationsList;
    }

    public boolean isToolsValidationFail() {
        return toolsValidationFail;
    }

    public void setToolsValidationFail(boolean toolsValidationFail) {
        this.toolsValidationFail = toolsValidationFail;
    }
    
}
