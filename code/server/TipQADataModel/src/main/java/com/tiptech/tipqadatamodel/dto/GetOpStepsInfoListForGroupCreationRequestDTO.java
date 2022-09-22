// LINT_TAG 3E4CAD222B7213B11A3C07F99961B5DA59312876C3998E2078A3A0D95DC95031
package com.tiptech.tipqadatamodel.dto;

public class GetOpStepsInfoListForGroupCreationRequestDTO extends BaseRequestDTO {
    private String operationCode;
    private String workOrder;

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }
}
