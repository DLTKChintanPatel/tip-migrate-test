package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class GSampleLevelsExtId implements Serializable {
    @Column(name = "REVISED_BY", nullable = false, length = 8)
    private String revisedBy;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "G_SAMPLE_LEVELS_PK", nullable = false)
    private long GSampleLevelsPk;

    public GSampleLevelsExtId() {
    }

    public GSampleLevelsExtId(String revisedBy, String businessUnit, long GSampleLevelsPk) {
        this.revisedBy = revisedBy;
        this.businessUnit = businessUnit;
        this.GSampleLevelsPk = GSampleLevelsPk;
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

    public long getGSampleLevelsPk() {
        return GSampleLevelsPk;
    }

    public void setGSampleLevelsPk(long GSampleLevelsPk) {
        this.GSampleLevelsPk = GSampleLevelsPk;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof GSampleLevelsExtId that)) return false;
        return getGSampleLevelsPk() == that.getGSampleLevelsPk() && getRevisedBy().equals(that.getRevisedBy()) && getBusinessUnit().equals(that.getBusinessUnit());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getRevisedBy(), getBusinessUnit(), getGSampleLevelsPk());
    }

}