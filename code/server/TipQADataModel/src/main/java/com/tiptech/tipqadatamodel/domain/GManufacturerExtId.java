package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

public class GManufacturerExtId implements Serializable {
    private long GManufacturerPk;
    private String businessUnit;

    public GManufacturerExtId() {
    }

    public long getGManufacturerPk() {
        return GManufacturerPk;
    }

    public void setGManufacturerPk(long GManufacturerPk) {
        this.GManufacturerPk = GManufacturerPk;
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
        if (!(o instanceof GManufacturerExtId that)) return false;
        return getGManufacturerPk() == that.getGManufacturerPk() && getBusinessUnit().equals(that.getBusinessUnit());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getGManufacturerPk(), getBusinessUnit());
    }
}
