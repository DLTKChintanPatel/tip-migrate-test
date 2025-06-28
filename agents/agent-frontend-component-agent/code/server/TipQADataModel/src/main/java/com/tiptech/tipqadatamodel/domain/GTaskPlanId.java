package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

public class GTaskPlanId implements Serializable {
    private long tpsn;
    private String businessUnit;

    public GTaskPlanId() {
    }

    public GTaskPlanId(long tpsn, String businessUnit) {
        this.tpsn = tpsn;
        this.businessUnit = businessUnit;
    }

    public long getTpsn() {
        return tpsn;
    }

    public void setTpsn(long tpsn) {
        this.tpsn = tpsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof GTaskPlanId that)) return false;
        return getTpsn() == that.getTpsn() && getBusinessUnit().equals(that.getBusinessUnit());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getTpsn(), getBusinessUnit());
    }
}
