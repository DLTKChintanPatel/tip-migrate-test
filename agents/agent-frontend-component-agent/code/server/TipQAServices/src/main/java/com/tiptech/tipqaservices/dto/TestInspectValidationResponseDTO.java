// LINT_TAG 5094C8FF4776ED7CB76218ED29827DCDA334231057CCD2B3A43464B90F8FF51C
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
    private List<String> failedFields;
    private String validationTypeOfFailure;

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

    public List<String> getFailedFields() {
        return failedFields;
    }

    public void setFailedFields(List<String> failedFields) {
        this.failedFields = failedFields;
    }

    public String getValidationTypeOfFailure() {
        return validationTypeOfFailure;
    }

    public void setValidationTypeOfFailure(String validationTypeOfFailure) {
        this.validationTypeOfFailure = validationTypeOfFailure;
    }
}
