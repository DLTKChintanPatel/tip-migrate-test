
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;


public class IpMeasurementDetailSubReportDTO {
    private String critCode;
    private BigDecimal measure;
    private String piece;
    private String serialNum;
    private BigDecimal min;
    private BigDecimal max;
    private BigDecimal target;

    public String getCritCode() {
        return critCode;
    }

    public BigDecimal getMeasure() {
        return measure;
    }

    public String getPiece() {
        return piece;
    }

    public String getSerialNum() {
        return serialNum;
    }

    public BigDecimal getMin() {
        return min;
    }

    public BigDecimal getMax() {
        return max;
    }

    public BigDecimal getTarget() {
        return target;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public void setMeasure(BigDecimal measure) {
        this.measure = measure;
    }

    public void setPiece(String piece) {
        this.piece = piece;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
    }

    public void setMin(BigDecimal min) {
        this.min = min;
    }

    public void setMax(BigDecimal max) {
        this.max = max;
    }

    public void setTarget(BigDecimal target) {
        this.target = target;
    }
    
}
