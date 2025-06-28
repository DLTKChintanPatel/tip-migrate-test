// LINT_TAG D5290FF50A3E0DAB83166039167F5EC10F62AA0F97442C8DE79A6E7A2DDE99C
package com.tiptech.tipqaservices.dto;

import java.math.BigDecimal;

public class MilStdCriteriaDTO {
    private Long criteriaPk;
    private BigDecimal specMin;
    private BigDecimal specMax;
    private String toleranceType;
    private Boolean preExistingFailure;

    public Long getCriteriaPk() {
        return criteriaPk;
    }

    public void setCriteriaPk(Long criteriaPk) {
        this.criteriaPk = criteriaPk;
    }

    public BigDecimal getSpecMin() {
        return specMin;
    }

    public void setSpecMin(BigDecimal specMin) {
        this.specMin = specMin;
    }

    public BigDecimal getSpecMax() {
        return specMax;
    }

    public void setSpecMax(BigDecimal specMax) {
        this.specMax = specMax;
    }

    public String getToleranceType() {
        return toleranceType;
    }

    public void setToleranceType(String toleranceType) {
        this.toleranceType = toleranceType;
    }

    public Boolean getPreExistingFailure() {
        return preExistingFailure;
    }

    public void setPreExistingFailure(Boolean preExistingFailure) {
        this.preExistingFailure = preExistingFailure;
    }
}
