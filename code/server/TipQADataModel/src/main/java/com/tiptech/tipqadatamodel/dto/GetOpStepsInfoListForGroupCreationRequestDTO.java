// LINT_TAG 1D48D9727CCDDB030A2129958940C395E64BFB7305F02036AF68A26F03DE6641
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
