package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

public class GtFedSupplyCodeExtId implements Serializable {
    private String fedSupplyCode;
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
