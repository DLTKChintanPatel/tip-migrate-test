package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

public class GTaskPlanTemplateUpperId implements Serializable {
    private long templateULSN;
    private String businessUnit;

    public GTaskPlanTemplateUpperId() {
    }

    public GTaskPlanTemplateUpperId(long templateULSN, String businessUnit) {
        this.templateULSN = templateULSN;
        this.businessUnit = businessUnit;
    }

    public long getTemplateULSN() {
        return templateULSN;
    }

    public void setTemplateULSN(long templateULSN) {
        this.templateULSN = templateULSN;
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
        if (!(o instanceof GTaskPlanTemplateUpperId that)) return false;
        return getTemplateULSN() == that.getTemplateULSN() && getBusinessUnit().equals(that.getBusinessUnit());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getTemplateULSN(), getBusinessUnit());
    }
}
