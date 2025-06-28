package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

public class AcExportClassificationId implements Serializable {
    private String exportClassification;
    private String businessUnit;

    public AcExportClassificationId() {
    }

    public String getExportClassification() {
        return exportClassification;
    }

    public void setExportClassification(String exportClassification) {
        this.exportClassification = exportClassification;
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
        if (!(o instanceof AcExportClassificationId that)) return false;
        return getExportClassification().equals(that.getExportClassification()) && getBusinessUnit().equals(that.getBusinessUnit());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getExportClassification(), getBusinessUnit());
    }
}
