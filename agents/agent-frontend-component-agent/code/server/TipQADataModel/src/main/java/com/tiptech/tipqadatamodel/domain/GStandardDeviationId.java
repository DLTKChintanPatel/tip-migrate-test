package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

public class GStandardDeviationId implements Serializable {
    private String sampleCode;
    private String inspectionLevel;
    private String businessUnit;

    public GStandardDeviationId() {
    }

    public String getSampleCode() {
        return sampleCode;
    }

    public void setSampleCode(String sampleCode) {
        this.sampleCode = sampleCode;
    }

    public String getInspectionLevel() {
        return inspectionLevel;
    }

    public void setInspectionLevel(String inspectionLevel) {
        this.inspectionLevel = inspectionLevel;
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
        if (!(o instanceof GStandardDeviationId that)) return false;
        return Objects.equals(getSampleCode(), that.getSampleCode()) && Objects.equals(getInspectionLevel(), that.getInspectionLevel()) && getBusinessUnit().equals(that.getBusinessUnit());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getSampleCode(), getInspectionLevel(), getBusinessUnit());
    }
}
