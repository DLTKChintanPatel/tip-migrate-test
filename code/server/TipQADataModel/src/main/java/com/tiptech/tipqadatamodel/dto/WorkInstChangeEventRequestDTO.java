// LINT_TAG 9956A812E6C61D3E840B26DA666F6E3906BC016606FA04E9C8AF836181C4B83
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
