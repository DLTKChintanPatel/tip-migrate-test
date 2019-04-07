// LINT_TAG 1E6BA30F4199019B94F4D1B1A10E25F3C3C78697C887D2779CA23614E1256E07
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.MaterialAllocationDTO;
import java.util.List;


public class GetMaterialAllocationListResponseDTO extends BaseDTO{
    private List<MaterialAllocationDTO> materialAllocationList;

    public void setMaterialAllocationList(List<MaterialAllocationDTO> materialAllocationList) {
        this.materialAllocationList = materialAllocationList;
    }

    public List<MaterialAllocationDTO> getMaterialAllocationList() {
        return materialAllocationList;
    }
}
