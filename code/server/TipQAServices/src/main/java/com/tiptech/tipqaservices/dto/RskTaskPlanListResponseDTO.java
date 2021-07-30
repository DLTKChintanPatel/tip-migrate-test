// LINT_TAG CEF47AD0784843B6781CF4DA5C17FF90F4B063C4DF11A2030A16C01FD5A303DB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RskTaskPlan;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class RskTaskPlanListResponseDTO extends BaseDTO {

    private List<RskTaskPlan> rskTaskPlanList;

    public List<RskTaskPlan> getRskTaskPlanList() {
        return rskTaskPlanList;
    }

    public void setRskTaskPlanList(List<RskTaskPlan> rskTaskPlanList) {
        this.rskTaskPlanList = rskTaskPlanList;
    }
}
