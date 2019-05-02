// LINT_TAG 3D54683F786E612650543F5ED7D68BE6241175BF45E22DEF42C9780CBDA6D4CB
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
