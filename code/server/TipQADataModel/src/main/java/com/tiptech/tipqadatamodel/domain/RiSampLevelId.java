package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class RiSampLevelId implements Serializable {
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "PLAN_CODE", length = 20)
    private String planCode;
    @Column(name = "RI_MASTER_PK", nullable = false)
    private long riMasterPk;

    public RiSampLevelId() {
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getPlanCode() {
        return planCode;
    }

    public void setPlanCode(String planCode) {
        this.planCode = planCode;
    }

    public long getRiMasterPk() {
        return riMasterPk;
    }

    public void setRiMasterPk(long riMasterPk) {
        this.riMasterPk = riMasterPk;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof RiSampLevelId that)) return false;
        return getRiMasterPk() == that.getRiMasterPk() && Objects.equals(getBusinessUnit(), that.getBusinessUnit()) && Objects.equals(getPlanCode(), that.getPlanCode());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getBusinessUnit(), getPlanCode(), getRiMasterPk());
    }
}