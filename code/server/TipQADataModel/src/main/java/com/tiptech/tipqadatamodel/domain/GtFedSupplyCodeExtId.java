package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class GtFedSupplyCodeExtId implements Serializable {
    @Column(name = "FED_SUPPLY_CODE", nullable = false, length = 8)
    private String fedSupplyCode;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;

    public GtFedSupplyCodeExtId() {
    }

    public GtFedSupplyCodeExtId(String fedSupplyCode, String businessUnit) {
        this.fedSupplyCode = fedSupplyCode;
        this.businessUnit = businessUnit;
    }

    public String getFedSupplyCode() {
        return fedSupplyCode;
    }

    public void setFedSupplyCode(String fedSupplyCode) {
        this.fedSupplyCode = fedSupplyCode;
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
        if (!(o instanceof GtFedSupplyCodeExtId that)) return false;
        return getFedSupplyCode().equals(that.getFedSupplyCode()) && getBusinessUnit().equals(that.getBusinessUnit());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getFedSupplyCode(), getBusinessUnit());
    }
}