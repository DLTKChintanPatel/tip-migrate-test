// LINT_TAG 53EDD00E458B939D3E5E88F3AA6A3E539A2DCF687E4FACBD0309F39AC1DC963F
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class SerialOperationStepRelationRequestDTO extends BaseRequestDTO {
    private String workOrder;
    private String operationCode;
    private Long stepOrder;
    private Long stepOrderSub;
    private List<Long> gSerialAssignPkList;

    public SerialOperationStepRelationRequestDTO() {
    }

    public String getWorkOrder() { return workOrder; }

    public void setWorkOrder(String workOrder) { this.workOrder = workOrder; }

    public String getOperationCode() { return operationCode;}

    public void setOperationCode(String operationCode) { this.operationCode = operationCode; }

    public Long getStepOrder() { return stepOrder; }

    public void setStepOrder(Long stepOrder) { this.stepOrder = stepOrder; }

    public Long getStepOrderSub() { return stepOrderSub; }

    public void setStepOrderSub(Long stepOrderSub) { this.stepOrderSub = stepOrderSub; }

    public List<Long> getgSerialAssignPkList() { return gSerialAssignPkList; }

    public void setgSerialAssignPkList(List<Long> gSerialAssignPkList) { this.gSerialAssignPkList = gSerialAssignPkList; }
}
