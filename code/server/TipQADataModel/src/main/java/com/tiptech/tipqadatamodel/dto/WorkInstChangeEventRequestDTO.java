// LINT_TAG 54BC385AC5D69FF0236F8302843B612B8D867AA34948B9467C1B669F9E592E05
package com.tiptech.tipqadatamodel.dto;

public class WorkInstChangeEventRequestDTO extends BaseRequestDTO {
    private WorkOrderQueryResult qryResult;

    public WorkOrderQueryResult getQryResult() {
        return qryResult;
    }

    public void setQryResult(WorkOrderQueryResult qryResult) {
        this.qryResult = qryResult;
    }
}
