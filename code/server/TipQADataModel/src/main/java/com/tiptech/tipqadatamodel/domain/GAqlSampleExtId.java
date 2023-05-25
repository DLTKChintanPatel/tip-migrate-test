package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

public class GAqlSampleExtId implements Serializable {
    private long gAqlSamplePk;
    private String revisedBy;
    private String businessUnit;

    public GAqlSampleExtId() {
    }

    public long getgAqlSamplePk() {
        return gAqlSamplePk;
    }

    public void setgAqlSamplePk(long gAqlSamplePk) {
        this.gAqlSamplePk = gAqlSamplePk;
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

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof GAqlSampleExtId that)) return false;
        return getgAqlSamplePk() == that.getgAqlSamplePk() && getRevisedBy().equals(that.getRevisedBy()) && getBusinessUnit().equals(that.getBusinessUnit());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getgAqlSamplePk(), getRevisedBy(), getBusinessUnit());
    }
}
