// LINT_TAG 99CC5BE4C700CBF5FAAEA64B5E72BAFB72D46759742DE90C277754A139F006D8
package com.tiptech.tipqadatamodel.dto;

public class SerialNumberByStepRequestDTO extends BaseRequestDTO {
    private String workOrder;
    private Long minStepSn;
    private boolean fetchByStep;
    private String operationCode;
    private Long stepOrder;
    private Long stepOrderSub;

    public SerialNumberByStepRequestDTO() {
    }

    public SerialNumberByStepRequestDTO(String workOrder, Long minStepSn, String businessUnit) {
        this.workOrder = workOrder;
        this.minStepSn = minStepSn;
        this.setBusinessUnit(businessUnit);
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public Long getMinStepSn() {
        return minStepSn;
    }

    public void setMinStepSn(Long minStepSn) {
        this.minStepSn = minStepSn;
    }

    public boolean isFetchByStep() {
        return fetchByStep;
    }

    public void setFetchByStep(boolean fetchByStep) {
        this.fetchByStep = fetchByStep;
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
}
