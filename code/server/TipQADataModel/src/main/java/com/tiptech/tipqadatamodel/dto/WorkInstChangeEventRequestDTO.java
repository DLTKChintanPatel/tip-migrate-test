// LINT_TAG 4CD962338C74D8FA2C2D46D5DC651606E86407F4D01DD2BAF8B1F65BCE8D4BC4
package com.tiptech.tipqadatamodel.dto;

public class WorkInstChangeEventRequestDTO extends BaseRequestDTO {
    private WorkOrderQueryResult qryResult;
    private String workOrder;
    private long changeEventNum;

    public WorkOrderQueryResult getQryResult() {
        return qryResult;
    }

    public void setQryResult(WorkOrderQueryResult qryResult) {
        this.qryResult = qryResult;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public long getChangeEventNum() {
        return changeEventNum;
    }

    public void setChangeEventNum(long changeEventNum) {
        this.changeEventNum = changeEventNum;
    }
}
