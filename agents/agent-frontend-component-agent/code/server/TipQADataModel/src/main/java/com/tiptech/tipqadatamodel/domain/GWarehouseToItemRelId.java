package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

public class GWarehouseToItemRelId implements Serializable {
    private String partNumber;
    private String businessUnit;
    private String warehouse;

    public GWarehouseToItemRelId() {
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof GWarehouseToItemRelId that)) return false;
        return getPartNumber().equals(that.getPartNumber()) && getBusinessUnit().equals(that.getBusinessUnit()) && getWarehouse().equals(that.getWarehouse());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getPartNumber(), getBusinessUnit(), getWarehouse());
    }
}
