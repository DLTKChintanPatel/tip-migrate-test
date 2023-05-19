package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

public class GSamplePlansExtId implements Serializable {
    private String revisedBy;
    private String businessUnit;
    private long GSamplePlansPk;

    public GSamplePlansExtId() {
    }

    public GSamplePlansExtId(String revisedBy, String businessUnit, long GSamplePlansPk) {
        this.revisedBy = revisedBy;
        this.businessUnit = businessUnit;
        this.GSamplePlansPk = GSamplePlansPk;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getGSamplePlansPk() {
        return GSamplePlansPk;
    }

    public void setGSamplePlansPk(long GSamplePlansPk) {
        this.GSamplePlansPk = GSamplePlansPk;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof GSamplePlansExtId that)) return false;
        return getGSamplePlansPk() == that.getGSamplePlansPk() && getRevisedBy().equals(that.getRevisedBy()) && getBusinessUnit().equals(that.getBusinessUnit());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getRevisedBy(), getBusinessUnit(), getGSamplePlansPk());
    }
}
