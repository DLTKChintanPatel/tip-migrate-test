// LINT_TAG C95917E0700B96A524444AD316A9FCC26BD02464F5ED9D41566DC3BE3A1566D1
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
