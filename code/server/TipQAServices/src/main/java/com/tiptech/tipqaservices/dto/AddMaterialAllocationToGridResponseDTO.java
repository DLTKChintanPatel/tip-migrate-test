// LINT_TAG 7AA95611D7BF5593E774BBCD50736506BBD558C5714B846F6EBD511CB8136647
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
