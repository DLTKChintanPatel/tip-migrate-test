// LINT_TAG E7569E03179A684DCE1FC28A84BE4CF422ADEFFFAB1A7A8C2F6D34E0D816639F

package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;


public class IpMeasurementDetailSubReportDTO {
    private String critCode;
    private BigDecimal measure;
    private String piece;
    private String serialNum;
    private BigDecimal min;
    private BigDecimal max;
    private BigDecimal target;

    private String dataCollection;
    private String dateCapture;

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

    public String getDataCollection() {
        return dataCollection;
    }

    public void setDataCollection(String dataCollection) {
        this.dataCollection = dataCollection;
    }

    public String getDateCapture() {
        return dateCapture;
    }

    public void setDateCapture(String dateCapture) {
        this.dateCapture = dateCapture;
    }
}
