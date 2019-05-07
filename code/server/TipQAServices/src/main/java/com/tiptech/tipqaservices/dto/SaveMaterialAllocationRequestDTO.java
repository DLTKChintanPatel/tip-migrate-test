// LINT_TAG 1F7EA4ADB7FB7506C0D4BFA739FC2784096A9D4562021E5468ED4C64EC4072E3
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ImMaterialAllocation;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;


public class SaveMaterialAllocationRequestDTO extends BaseRequestDTO{
    private List<ImMaterialAllocation> materialAllocationList;

    public void setMaterialAllocationList(List<ImMaterialAllocation> materialAllocationList) {
        this.materialAllocationList = materialAllocationList;
    }

    public List<ImMaterialAllocation> getMaterialAllocationList() {
        return materialAllocationList;
    }
}
