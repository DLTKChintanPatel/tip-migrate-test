// LINT_TAG 7399A3BA7834966B71CF9C9C59B8B095C90B3A0689B70646342C3BB4B360FC80

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class GetGWorkOrderOperationStepsListRequestDTO extends BaseRequestDTO{
    private String workOrder;
    private String operationCode;
    private String operationDesc;
    
    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }
    
    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getOperationDesc() {
        return operationDesc;
    }

    public void setOperationDesc(String operationDesc) {
        this.operationDesc = operationDesc;
    }

}
