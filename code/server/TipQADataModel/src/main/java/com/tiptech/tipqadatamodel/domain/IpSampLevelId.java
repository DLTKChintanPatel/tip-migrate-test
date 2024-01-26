package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

public class IpSampLevelId implements Serializable {
    private String planCode;
    private String businessUnit;
    private long ipMasterPk;

    public IpSampLevelId() {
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

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof IpSampLevelId that)) return false;
        return getIpMasterPk() == that.getIpMasterPk() && Objects.equals(getPlanCode(), that.getPlanCode()) && Objects.equals(getBusinessUnit(), that.getBusinessUnit());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getPlanCode(), getBusinessUnit(), getIpMasterPk());
    }
}
