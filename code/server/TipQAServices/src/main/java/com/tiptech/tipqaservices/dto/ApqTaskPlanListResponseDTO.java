// LINT_TAG CEF47AD0784843B6781CF4DA5C17FF90F4B063C4DF11A2030A16C01FD5A303DB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ApqTaskPlan;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class ApqTaskPlanListResponseDTO extends BaseDTO {

    private List<ApqTaskPlan> apqTaskPlanList;

    public List<ApqTaskPlan> getApqTaskPlanList() {
        return apqTaskPlanList;
    }

    public void setApqTaskPlanList(List<ApqTaskPlan> apqTaskPlanList) {
        this.apqTaskPlanList = apqTaskPlanList;
    }
}
