// LINT_TAG AA7579A7B2D5CAAC5E123CD9AECBAF189A8AA0F7CCF9E433A80258158AFB8EE0
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ImMaterialAllocation;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class GetMaterialAllocationListResponseDTO extends BaseDTO{
    private List<ImMaterialAllocation> materialAllocationList;

    public void setMaterialAllocationList(List<ImMaterialAllocation> materialAllocationList) {
        this.materialAllocationList = materialAllocationList;
    }

    public List<ImMaterialAllocation> getMaterialAllocationList() {
        return materialAllocationList;
    }
}
