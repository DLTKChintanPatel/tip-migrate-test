package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ApqTaskPlan;
import com.tiptech.tipqadatamodel.domain.CaTaskPlan;
import com.tiptech.tipqadatamodel.domain.CmTaskPlan;
import com.tiptech.tipqadatamodel.domain.FmeTaskPlan;
import com.tiptech.tipqadatamodel.domain.GTaskPlan;
import com.tiptech.tipqadatamodel.domain.NcTaskPlan;
import com.tiptech.tipqadatamodel.domain.RskTaskPlan;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class TaskPlanEmailRequestDTO extends BaseDTO {
    private List<NcTaskPlan> ncTaskPlans;
    private List<CaTaskPlan> caTaskPlans;
    private List<ApqTaskPlan> apqTaskPlans;
    private List<CmTaskPlan> cmTaskPlans;
    private List<RskTaskPlan> rskTaskPlans;
    private List<FmeTaskPlan> fmeTaskPlans;
    private List<GTaskPlan> dmTaskPlans;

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

    public List<CmTaskPlan> getCmTaskPlans() {
        return cmTaskPlans;
    }

    public void setCmTaskPlans(List<CmTaskPlan> cmTaskPlans) {
        this.cmTaskPlans = cmTaskPlans;
    }

    public List<RskTaskPlan> getRskTaskPlans() {
        return rskTaskPlans;
    }

    public void setRskTaskPlans(List<RskTaskPlan> rskTaskPlans) {
        this.rskTaskPlans = rskTaskPlans;
    }

    public List<FmeTaskPlan> getFmeTaskPlans() {
        return fmeTaskPlans;
    }

    public void setFmeTaskPlans(List<FmeTaskPlan> fmeTaskPlans) {
        this.fmeTaskPlans = fmeTaskPlans;
    }

    public List<GTaskPlan> getDmTaskPlans() {
        return dmTaskPlans;
    }

    public void setDmTaskPlans(List<GTaskPlan> dmTaskPlans) {
        this.dmTaskPlans = dmTaskPlans;
    }

}
