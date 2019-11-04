// LINT_TAG 5F497F4222745F48312BC7AECD66D7D1C00B0D77AA237B5043AF8E37F41E9641

package com.tiptech.tipqadatamodel.dto;

public class WorkOrderOperationStepModifiedResponseDTO {
    private String loginId;
    private String firstName;
    private String lastName;
    private Long operationStep;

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
    
}
