// LINT_TAG BFE44C797B367C491802D3B1E5AC842DC3EDC8D0AAC7D6A7EC7442567266AB5A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.FmeTypeTaskPlanTempRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class FmeTypeTaskPlanTempRelListResponseDTO extends BaseDTO {
    List<FmeTypeTaskPlanTempRelDTO> fmeTypeTaskPlanTempRelList;

    public List<FmeTypeTaskPlanTempRelDTO> getFmeTypeTaskPlanTempRelList() {
        return fmeTypeTaskPlanTempRelList;
    }

    public void setFmeTypeTaskPlanTempRelList(List<FmeTypeTaskPlanTempRelDTO> fmeTypeTaskPlanTempRelList) {
        this.fmeTypeTaskPlanTempRelList = fmeTypeTaskPlanTempRelList;
    }
}
