package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ApqTaskPlan;
import com.tiptech.tipqadatamodel.domain.CaTaskPlan;
import com.tiptech.tipqadatamodel.domain.CmTaskPlan;
import com.tiptech.tipqadatamodel.domain.FmeTaskPlan;
import com.tiptech.tipqadatamodel.domain.NcTaskPlan;
import com.tiptech.tipqadatamodel.domain.RskTaskPlan;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class TaskPlanEmailRequestDTO extends BaseDTO {
    private List<NcTaskPlan> ncTaskPlans;

    public List<NcTaskPlan> getNcTaskPlans() {
        return ncTaskPlans;
    }

    public void setNcTaskPlans(List<NcTaskPlan> ncTaskPlans) {
        this.ncTaskPlans = ncTaskPlans;
    }

}
