package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class GTaskPlanTemplateLowerId implements Serializable {
    @Column(name = "TEMPLATE_LLSN", nullable = false)
    private long templateLLSN;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;

    public GTaskPlanTemplateLowerId() {
    }

    public GTaskPlanTemplateLowerId(long templateLLSN, String businessUnit) {
        this.templateLLSN = templateLLSN;
        this.businessUnit = businessUnit;
    }

    public long getTemplateLLSN() {
        return templateLLSN;
    }

    public void setTemplateLLSN(long templateLLSN) {
        this.templateLLSN = templateLLSN;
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
        if (!(o instanceof GTaskPlanTemplateLowerId that)) return false;
        return getTemplateLLSN() == that.getTemplateLLSN() && getBusinessUnit().equals(that.getBusinessUnit());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getTemplateLLSN(), getBusinessUnit());
    }
}