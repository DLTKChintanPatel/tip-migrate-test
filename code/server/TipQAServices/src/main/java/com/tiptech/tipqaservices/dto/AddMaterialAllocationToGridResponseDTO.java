// LINT_TAG 4F1A4CF8872D81D90C4BCDEB909FD3E635130527CD06B5EF5F4899BB788C932E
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
