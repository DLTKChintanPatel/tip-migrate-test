// LINT_TAG 46675FEFC436B005384C3330747AB73E29494BE67BE708E612BC72665D303F01
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class TimeLapseWarningDataRequestDTO extends BaseRequestDTO {
    private String workOrder;
    private long routeRev;
    private String moduleName;
    private long snsn;
    private long operationStepPk;

    public String getModuleName() {
        return moduleName;
    }

    public void setModuleName(String moduleName) {
        this.moduleName = moduleName;
    }

    public long getRouteRev() {
        return routeRev;
    }

    public void setRouteRev(long routeRev) {
        this.routeRev = routeRev;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public long getSnsn() {
        return snsn;
    }

    public void setSnsn(long snsn) {
        this.snsn = snsn;
    }

    public long getOperationStepPk() {
        return operationStepPk;
    }

    public void setOperationStepPk(long operationStepPk) {
        this.operationStepPk = operationStepPk;
    }
}
