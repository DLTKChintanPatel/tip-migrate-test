// LINT_TAG CD26D8DBE6CC6600E1E9E8CF91533FC06A24B0FCDF2CFCD7B85D3944B2E62F32
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class NcWorkflowHoldStatusRequestDTO extends BaseRequestDTO {
    private String workOrder;
    private String operationCode;
    private Long stepOrder;
    private Long stepOrderSub;
    private List<String> serialList;
    private String moduleType;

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

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public List<String> getSerialList() {
        return serialList;
    }

    public void setSerialList(List<String> serialList) {
        this.serialList = serialList;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }
}
