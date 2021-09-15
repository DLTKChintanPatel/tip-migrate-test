// LINT_TAG B63344587E2B7A4477C15A1640228E776DCDB7D27D02BBF8DE146F909FEABD7A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmTaskPlan;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class CmTaskPlanListResponseDTO extends BaseDTO {
    private List<CmTaskPlan> cmTaskPlanList;

    public List<CmTaskPlan> getCmTaskPlanList() {
        return cmTaskPlanList;
    }

    public void setCmTaskPlanList(List<CmTaskPlan> cmTaskPlanList) {
        this.cmTaskPlanList = cmTaskPlanList;
    }
}
