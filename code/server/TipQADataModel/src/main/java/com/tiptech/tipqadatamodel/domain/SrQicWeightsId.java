package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class SrQicWeightsId implements Serializable {
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "QIC_CODE", nullable = false, length = 10)
    private String qicCode;
    @Column(name = "SR_CATEGORY", nullable = false, length = 30)
    private String srCategory;

    public SrQicWeightsId() {
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getQicCode() {
        return qicCode;
    }

    public void setQicCode(String qicCode) {
        this.qicCode = qicCode;
    }

    public String getSrCategory() {
        return srCategory;
    }

    public void setSrCategory(String srCategory) {
        this.srCategory = srCategory;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof SrQicWeightsId that)) return false;
        return Objects.equals(getBusinessUnit(), that.getBusinessUnit()) && Objects.equals(getQicCode(), that.getQicCode()) && Objects.equals(getSrCategory(), that.getSrCategory());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getBusinessUnit(), getQicCode(), getSrCategory());
    }
}