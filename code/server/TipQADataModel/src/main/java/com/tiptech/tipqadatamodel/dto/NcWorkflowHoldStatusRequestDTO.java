// LINT_TAG EC47C6ADEF4150CB3E6FE907AC10E8E0FA0E8A2C46511D6C44B4AB7F68444DA8
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class NcWorkflowHoldStatusRequestDTO extends BaseRequestDTO {
    private String workOrder;
    private String operationCode;
    private Long stepOrder;
    private Long stepOrderSub;
    private List<String> serialList;
    private String moduleType;
    private List <Long> ncsnList;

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

    public List<Long> getNcsnList() {
        return ncsnList;
    }

    public void setNcsnList(List<Long> ncsnList) {
        this.ncsnList = ncsnList;
    }
}
