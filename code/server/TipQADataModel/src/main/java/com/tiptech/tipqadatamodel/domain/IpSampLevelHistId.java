package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class IpSampLevelHistId implements Serializable {
    @Column(name = "PLAN_CODE", length = 20)
    private String planCode;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "IP_MASTER_PK", nullable = false)
    private long ipMasterPk;
    @Column(name = "CURR_LVL_REV")
    private long currLvlRev;

    public IpSampLevelHistId() {
    }

    public String getPlanCode() {
        return planCode;
    }

    public void setPlanCode(String planCode) {
        this.planCode = planCode;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getIpMasterPk() {
        return ipMasterPk;
    }

    public void setIpMasterPk(long ipMasterPk) {
        this.ipMasterPk = ipMasterPk;
    }

    public long getCurrLvlRev() {
        return currLvlRev;
    }

    public void setCurrLvlRev(long currLvlRev) {
        this.currLvlRev = currLvlRev;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof IpSampLevelHistId that)) return false;
        return getIpMasterPk() == that.getIpMasterPk() && getCurrLvlRev() == that.getCurrLvlRev() && Objects.equals(getPlanCode(), that.getPlanCode()) && Objects.equals(getBusinessUnit(), that.getBusinessUnit());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getPlanCode(), getBusinessUnit(), getIpMasterPk(), getCurrLvlRev());
    }
}