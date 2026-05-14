package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class GAqlSampleExtId implements Serializable {
    @Column(name = "G_AQL_SAMPLE_PK", nullable = false)
    private long gAqlSamplePk;
    @Column(name = "REVISED_BY", nullable = false, length = 8)
    private String revisedBy;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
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