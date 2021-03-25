// LINT_TAG 9112D9734391318A5812C3D0C726B4E9ECD20C96678CCA85BFD690E56B4F7144
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class TcLatestInventoryShelfLifeDataRequestDTO extends BaseRequestDTO {
    private long tcmInventoryPk;
    private List<String> workOrderList;

    public long getTcmInventoryPk() {
        return tcmInventoryPk;
    }

    public void setTcmInventoryPk(long tcmInventoryPk) {
        this.tcmInventoryPk = tcmInventoryPk;
    }

    public List<String> getWorkOrderList() {
        return workOrderList;
    }

    public void setWorkOrderList(List<String> workOrderList) {
        this.workOrderList = workOrderList;
    }
}
