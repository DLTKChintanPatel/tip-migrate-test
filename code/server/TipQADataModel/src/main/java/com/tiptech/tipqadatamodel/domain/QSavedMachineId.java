package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class QSavedMachineId implements Serializable {
    @Column(name = "OWNER_ID", nullable = false, length = 100)
    private String ownerId;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;

    public QSavedMachineId() {
    }

    public String getOwnerId() {
        return ownerId;
    }

    public void setOwnerId(String ownerId) {
        this.ownerId = ownerId;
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
        if (!(o instanceof QSavedMachineId that)) return false;
        return Objects.equals(getOwnerId(), that.getOwnerId()) && Objects.equals(getBusinessUnit(), that.getBusinessUnit());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getOwnerId(), getBusinessUnit());
    }
}