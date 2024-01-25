// LINT_TAG A97B9AC5980B143391E1ECAC9C67D865A9A94887D82F7BCC201860A2A6E94089

package com.tiptech.tipqadatamodel.dto;

public class WorkOrderOperationStepModifiedResponseDTO {
    private String loginId;
    private String firstName;
    private String lastName;
    private Long operationStep;
    private Long operationStepSub;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public Long getOperationStep() {
        return operationStep;
    }

    public void setOperationStep(Long operationStep) {
        this.operationStep = operationStep;
    }

    public Long getOperationStepSub() {
        return operationStepSub;
    }

    public void setOperationStepSub(Long operationStepSub) {
        this.operationStepSub = operationStepSub;
    }
    
}
