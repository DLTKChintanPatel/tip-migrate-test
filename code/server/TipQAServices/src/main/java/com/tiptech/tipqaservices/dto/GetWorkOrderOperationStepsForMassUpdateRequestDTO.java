// LINT_TAG ACCB8CF72DD6E06D33BBE042ED82BF3FED3ABE063A6F341F57AA539CDA161F45
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GetWorkOrderOperationStepsForMassUpdateRequestDTO extends BaseRequestDTO{
    private String workOrder;
    private String operationCode;
    private String stepOrder;
    private String stepOrderSub;
    private long auditTrailRevision;
    private boolean fromRoutingScreen;
    private Long planNumber;
    private Long planRevision;
    private boolean forChangeEventMassUpdate;

    public boolean isFromRoutingScreen() {
        return fromRoutingScreen;
    }

    public void setFromRoutingScreen(boolean fromRoutingScreen) {
        this.fromRoutingScreen = fromRoutingScreen;
    }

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

    public String getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(String stepOrder) {
        this.stepOrder = stepOrder;
    }

    public String getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(String stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public long getAuditTrailRevision() {
        return auditTrailRevision;
    }

    public void setAuditTrailRevision(long auditTrailRevision) {
        this.auditTrailRevision = auditTrailRevision;
    }

    public GetWorkOrderOperationStepsForMassUpdateRequestDTO() {
    }

    public Long getPlanNumber() {
        return planNumber;
    }

    public void setPlanNumber(Long planNumber) {
        this.planNumber = planNumber;
    }

    public Long getPlanRevision() {
        return planRevision;
    }

    public void setPlanRevision(Long planRevision) {
        this.planRevision = planRevision;
    }

    public boolean isForChangeEventMassUpdate() {
        return forChangeEventMassUpdate;
    }

    public void setForChangeEventMassUpdate(boolean forChangeEventMassUpdate) {
        this.forChangeEventMassUpdate = forChangeEventMassUpdate;
    }
}
