// LINT_TAG FFF2D69BD5BFCDB5AB3991BF06C97478C63A2265E498D124403162EEB3F2F245
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CmTypeTaskPlanTempRelDTO;

import java.util.List;

public class CmTypeTaskPlanTempRelListResponseDTO extends BaseDTO {
    private List<CmTypeTaskPlanTempRelDTO> cmTypeTaskPlanTempRelList;

    public List<CmTypeTaskPlanTempRelDTO> getCmTypeTaskPlanTempRelList() {
        return cmTypeTaskPlanTempRelList;
    }

    public void setCmTypeTaskPlanTempRelList(List<CmTypeTaskPlanTempRelDTO> cmTypeTaskPlanTempRelList) {
        this.cmTypeTaskPlanTempRelList = cmTypeTaskPlanTempRelList;
    }
}
