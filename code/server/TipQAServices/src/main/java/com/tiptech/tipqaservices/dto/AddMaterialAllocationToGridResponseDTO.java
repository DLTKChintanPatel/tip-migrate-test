// LINT_TAG 77A353B19128A9E31B8DDE6BCC7025B932F73D61D8286BFE263DCFDF8BD400F6
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnBomLower;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.MaterialAllocationDTO;


public class AddMaterialAllocationToGridResponseDTO extends BaseDTO{
    private MaterialAllocationDTO materialAllocation;
    private SnBomLower snBomLower;

    public SnBomLower getSnBomLower() {
        return snBomLower;
    }

    public void setSnBomLower(SnBomLower snBomLower) {
        this.snBomLower = snBomLower;
    }

    public void setMaterialAllocation(MaterialAllocationDTO materialAllocation) {
        this.materialAllocation = materialAllocation;
    }

    public MaterialAllocationDTO getMaterialAllocation() {
        return materialAllocation;
    }
}
