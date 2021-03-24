// LINT_TAG 537E20CED629FFAECAF31A65EA2F06CA247C0224D6D9B5C974D6CEACC07A9A4D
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
