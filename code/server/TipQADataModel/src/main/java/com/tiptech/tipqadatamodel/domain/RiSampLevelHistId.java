package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

public class RiSampLevelHistId implements Serializable {
    private String businessUnit;
    private Long currLvlRev;
    private String planCode;
    private long riMasterPk;

    public RiSampLevelHistId() {
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Long getCurrLvlRev() {
        return currLvlRev;
    }

    public void setCurrLvlRev(Long currLvlRev) {
        this.currLvlRev = currLvlRev;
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
        if (!(o instanceof RiSampLevelHistId that)) return false;
        return getRiMasterPk() == that.getRiMasterPk() && Objects.equals(getBusinessUnit(), that.getBusinessUnit()) && Objects.equals(getCurrLvlRev(), that.getCurrLvlRev()) && Objects.equals(getPlanCode(), that.getPlanCode());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getBusinessUnit(), getCurrLvlRev(), getPlanCode(), getRiMasterPk());
    }
}
