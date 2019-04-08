// LINT_TAG C0812763701FC2144B5D8BE1AF732B7E27F169094A4514733A343463DD5D0B86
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
