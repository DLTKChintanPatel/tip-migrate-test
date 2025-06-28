package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

public class GItemMasterExtId implements Serializable {
    private String partNumber;
    private String businessUnit;

    public GItemMasterExtId() {

    }

    public GItemMasterExtId(String partNumber, String businessUnit) {
        this.partNumber = partNumber;
        this.businessUnit = businessUnit;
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

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof GItemMasterExtId that)) return false;
        return Objects.equals(getPartNumber(), that.getPartNumber()) && Objects.equals(getBusinessUnit(), that.getBusinessUnit());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getPartNumber(), getBusinessUnit());
    }


}
