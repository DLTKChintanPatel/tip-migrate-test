package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class GtRepairExtId implements Serializable {
    @Column(name = "REPAIR_SN", nullable = false)
    private long repairSn;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;

    public GtRepairExtId() {
    }

    public long getRepairSn() {
        return repairSn;
    }

    public void setRepairSn(long repairSn) {
        this.repairSn = repairSn;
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
        if (!(o instanceof GtRepairExtId that)) return false;
        return getRepairSn() == that.getRepairSn() && getBusinessUnit().equals(that.getBusinessUnit());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getRepairSn(), getBusinessUnit());
    }
}