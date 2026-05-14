package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class SrVendorLetterQmId implements Serializable {
    @Column(name = "CONFIG_NAME", nullable = false, length = 10)
    private String configName;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;

    public SrVendorLetterQmId() {
    }

    public String getConfigName() {
        return configName;
    }

    public void setConfigName(String configName) {
        this.configName = configName;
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
        if (!(o instanceof SrVendorLetterQmId that)) return false;
        return Objects.equals(getConfigName(), that.getConfigName()) && Objects.equals(getBusinessUnit(), that.getBusinessUnit());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getConfigName(), getBusinessUnit());
    }
}