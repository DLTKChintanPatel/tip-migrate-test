// LINT_TAG A3FB2BC3447329409B5CD0625B21FE13E911C94F5203B804620625AE1464B632

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class GetGWorkOrderOperationStepsListRequestDTO extends BaseRequestDTO{
    private String workOrder;
    private String operationCode;
    private long stepOrder;
    private long stepOrderSub;
    private String operationDesc;
    private String appliesToIp;
    private String appliesToSn;
    private boolean fromWorkOrderHoldStep;
    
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

    public long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public String getAppliesToIp() {
        return appliesToIp;
    }

    public void setAppliesToIp(String appliesToIp) {
        this.appliesToIp = appliesToIp;
    }

    public String getAppliesToSn() {
        return appliesToSn;
    }

    public void setAppliesToSn(String appliesToSn) {
        this.appliesToSn = appliesToSn;
    }

    public boolean isFromWorkOrderHoldStep() {
        return fromWorkOrderHoldStep;
    }

    public void setFromWorkOrderHoldStep(boolean fromWorkOrderHoldStep) {
        this.fromWorkOrderHoldStep = fromWorkOrderHoldStep;
    }
}
