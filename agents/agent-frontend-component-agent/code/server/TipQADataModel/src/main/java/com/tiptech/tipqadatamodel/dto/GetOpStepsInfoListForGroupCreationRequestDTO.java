// LINT_TAG 1D48D9727CCDDB030A2129958940C395E64BFB7305F02036AF68A26F03DE6641
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class GetOpStepsInfoListForGroupCreationRequestDTO extends BaseRequestDTO {
    private String operationCode;
    private List<String> workOrderList;

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public List<String> getWorkOrderList() {
        return workOrderList;
    }

    public void setWorkOrderList(List<String> workOrderList) {
        this.workOrderList = workOrderList;
    }
}
