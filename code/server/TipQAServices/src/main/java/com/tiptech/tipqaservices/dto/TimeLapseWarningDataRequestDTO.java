// LINT_TAG CF5800F16B39B2F3938CCDBD4A19B73435225BB93E8302790DB8FBFD5D577273
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class TimeLapseWarningDataRequestDTO extends BaseRequestDTO {
    private String workOrder;
    private long routeRev;
    private String moduleName;
    private long snsn;
    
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
}
