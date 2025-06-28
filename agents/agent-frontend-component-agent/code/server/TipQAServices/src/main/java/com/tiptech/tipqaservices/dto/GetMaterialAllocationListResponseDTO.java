// LINT_TAG F8199B29509DE24AAEC82E22A1E483264557F19F5A4D048FC9C1155422713BC2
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
