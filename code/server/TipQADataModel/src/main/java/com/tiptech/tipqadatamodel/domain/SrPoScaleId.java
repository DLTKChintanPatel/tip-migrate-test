package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

public class SrPoScaleId implements Serializable {
    private String businessUnit;
    private String srCategory;
    private long daysEarlyLate;

    public SrPoScaleId() {
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSrCategory() {
        return srCategory;
    }

    public void setSrCategory(String srCategory) {
        this.srCategory = srCategory;
    }

    public long getDaysEarlyLate() {
        return daysEarlyLate;
    }

    public void setDaysEarlyLate(long daysEarlyLate) {
        this.daysEarlyLate = daysEarlyLate;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof SrPoScaleId that)) return false;
        return getDaysEarlyLate() == that.getDaysEarlyLate() && Objects.equals(getBusinessUnit(), that.getBusinessUnit()) && Objects.equals(getSrCategory(), that.getSrCategory());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getBusinessUnit(), getSrCategory(), getDaysEarlyLate());
    }
}
