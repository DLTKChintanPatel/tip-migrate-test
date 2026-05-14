package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class GStandardDeviationId implements Serializable {
    @Column(name = "SAMPLE_CODE", length = 1)
    private String sampleCode;
    @Column(name = "INSPECTION_LEVEL", length = 20)
    private String inspectionLevel;
    @Column(name = "BUSINESS_UNIT", length = 3)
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