// LINT_TAG BFCD343302D4B2F8AF9937DAA1B6A7BCDE979F1671267BA9606AAE8A303394D4
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmeTaskPlan;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class FmeTaskPlanListResponseDTO extends BaseDTO {

    private List<FmeTaskPlan> fmeTaskPlanList;

    public List<FmeTaskPlan> getFmeTaskPlanList() {
        return fmeTaskPlanList;
    }

    public void setFmeTaskPlanList(List<FmeTaskPlan> fmeTaskPlanList) {
        this.fmeTaskPlanList = fmeTaskPlanList;
    }
}
