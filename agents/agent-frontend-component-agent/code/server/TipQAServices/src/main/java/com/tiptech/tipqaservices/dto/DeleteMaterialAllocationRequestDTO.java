// LINT_TAG 1F4FD5F678AD420FA2975C01E303CC5BF2F08A361B85883DCB114D0FA166B491
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class DeleteMaterialAllocationRequestDTO extends BaseRequestDTO{
    private String workOrder;
    private long imMaterialAllocationPk;

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public void setImMaterialAllocationPk(long imMaterialAllocationPk) {
        this.imMaterialAllocationPk = imMaterialAllocationPk;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public long getImMaterialAllocationPk() {
        return imMaterialAllocationPk;
    }
}
