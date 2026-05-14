package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class SrConfigurationId implements Serializable {
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "SR_CATEGORY", nullable = false, length = 30)
    private String srCategory;
    @Column(name = "SR_CATEGORY_REV", nullable = false)
    private long srCategoryRev;

    public SrConfigurationId() {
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

    public long getSrCategoryRev() {
        return srCategoryRev;
    }

    public void setSrCategoryRev(long srCategoryRev) {
        this.srCategoryRev = srCategoryRev;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof SrConfigurationId that)) return false;
        return getSrCategoryRev() == that.getSrCategoryRev() && Objects.equals(getBusinessUnit(), that.getBusinessUnit()) && Objects.equals(getSrCategory(), that.getSrCategory());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getBusinessUnit(), getSrCategory(), getSrCategoryRev());
    }
}