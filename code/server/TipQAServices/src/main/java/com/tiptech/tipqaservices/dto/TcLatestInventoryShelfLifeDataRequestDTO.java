// LINT_TAG 8D6AFF017AC10E61F97EE9C35A3C965686C9ED83781841659FE687EDDC9B1682
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class TcLatestInventoryShelfLifeDataRequestDTO extends BaseRequestDTO {
    private long tcmInventoryPk;
    private String workOrder;

    public long getTcmInventoryPk() {
        return tcmInventoryPk;
    }

    public void setTcmInventoryPk(long tcmInventoryPk) {
        this.tcmInventoryPk = tcmInventoryPk;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }
}
