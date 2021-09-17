// LINT_TAG FFCE4BF7432462B78DC67DB15076119BF7E13A8161FB239B154B0958AD1B1E2A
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
