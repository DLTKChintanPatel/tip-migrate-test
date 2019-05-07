// LINT_TAG D984F190352123A97EE27AFC7F5144EEADF202A152CCB64B2B81BF4528481478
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
