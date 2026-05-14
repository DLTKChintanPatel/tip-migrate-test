package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class GWarehouseToItemRelId implements Serializable {
    @Column(name = "PART_NUMBER", nullable = false, length = 50)
    private String partNumber;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "WAREHOUSE", nullable = false, length = 8)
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