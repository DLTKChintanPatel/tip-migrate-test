// LINT_TAG B3F334BEF95763B5C55C20D79867267049E7CF5BFD882DD4CD7476E962A8671E
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class RiCriteriaForLotCertiReportDTO {

    private String critCode;
    private String critDesc;
    private Long critRev;
    private BigDecimal passQty;
    private BigDecimal failQty;
    private BigDecimal maxMeasure;
    private BigDecimal minMeasure;
    private BigDecimal avgMeasure;
    private BigDecimal measure;
    private Long critSn;

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public String getCritDesc() {
        return critDesc;
    }

    public void setCritDesc(String critDesc) {
        this.critDesc = critDesc;
    }

    public Long getCritRev() {
        return critRev;
    }

    public void setCritRev(Long critRev) {
        this.critRev = critRev;
    }

    public BigDecimal getPassQty() {
        return passQty;
    }

    public void setPassQty(BigDecimal passQty) {
        this.passQty = passQty;
    }

    public BigDecimal getFailQty() {
        return failQty;
    }

    public void setFailQty(BigDecimal failQty) {
        this.failQty = failQty;
    }

    public BigDecimal getMaxMeasure() {
        return maxMeasure;
    }

    public void setMaxMeasure(BigDecimal maxMeasure) {
        this.maxMeasure = maxMeasure;
    }

    public BigDecimal getMinMeasure() {
        return minMeasure;
    }

    public void setMinMeasure(BigDecimal minMeasure) {
        this.minMeasure = minMeasure;
    }

    public BigDecimal getAvgMeasure() {
        return avgMeasure;
    }

    public void setAvgMeasure(BigDecimal avgMeasure) {
        this.avgMeasure = avgMeasure;
    }

    public BigDecimal getMeasure() {
        return measure;
    }

    public void setMeasure(BigDecimal measure) {
        this.measure = measure;
    }

    public Long getCritSn() {
        return critSn;
    }

    public void setCritSn(Long critSn) {
        this.critSn = critSn;
    }
}
