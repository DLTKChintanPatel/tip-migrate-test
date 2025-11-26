package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ApqTaskPlan;
import com.tiptech.tipqadatamodel.domain.CaTaskPlan;
import com.tiptech.tipqadatamodel.domain.NcTaskPlan;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class TaskPlanEmailRequestDTO extends BaseDTO {
    private List<NcTaskPlan> ncTaskPlans;
    private List<CaTaskPlan> caTaskPlans;
    private List<ApqTaskPlan> apqTaskPlans;

    public List<NcTaskPlan> getNcTaskPlans() {
        return ncTaskPlans;
    }

    public void setNcTaskPlans(List<NcTaskPlan> ncTaskPlans) {
        this.ncTaskPlans = ncTaskPlans;
    }

    public List<CaTaskPlan> getCaTaskPlans() {
        return caTaskPlans;
    }

    public void setCaTaskPlans(List<CaTaskPlan> caTaskPlans) {
        this.caTaskPlans = caTaskPlans;
    }

    public List<ApqTaskPlan> getApqTaskPlans() {
        return apqTaskPlans;
    }

    public void setApqTaskPlans(List<ApqTaskPlan> apqTaskPlans) {
        this.apqTaskPlans = apqTaskPlans;
    }

}
