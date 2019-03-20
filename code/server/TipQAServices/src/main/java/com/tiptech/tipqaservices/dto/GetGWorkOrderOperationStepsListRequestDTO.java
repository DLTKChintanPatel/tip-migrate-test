// LINT_TAG 1F40CB67DFD3304612863EDD315C53C113D2014099D458BF1FB997247ACF92DB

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
