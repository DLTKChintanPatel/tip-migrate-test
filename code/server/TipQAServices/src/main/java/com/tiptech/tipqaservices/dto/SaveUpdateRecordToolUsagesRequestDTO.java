// LINT_TAG 506EA755C6B7C397DC99C344D24C8C42AC414CCF391297A08274B299E8B6A13C
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class SaveUpdateRecordToolUsagesRequestDTO extends BaseRequestDTO{
    private String workOrder;
    private String operationCode;
    private long stepOrder;
    private long stepOrderSub;
    private String toolNum;

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public void setStepOrder(long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public void setStepOrderSub(long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public long getStepOrder() {
        return stepOrder;
    }

    public long getStepOrderSub() {
        return stepOrderSub;
    }

    public String getToolNum() {
        return toolNum;
    }
}
