// LINT_TAG EB1021EEDFCCE1490BDCC108B53981735C42E56DD229E49043CE917BDCC12EA3
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.MaterialAllocationDTO;


public class AddMaterialAllocationToGridResponseDTO extends BaseDTO{
    private MaterialAllocationDTO materialAllocation;

    public void setMaterialAllocation(MaterialAllocationDTO materialAllocation) {
        this.materialAllocation = materialAllocation;
    }

    public MaterialAllocationDTO getMaterialAllocation() {
        return materialAllocation;
    }
}
