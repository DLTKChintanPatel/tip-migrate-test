// LINT_TAG DA11ADF39F72DE13D17A6620979B92A791623D7700DB78A17494DC39B50B9384
package com.tiptech.tipqaservices.dto;

public class GtRRReportXYChartDTO {
    private Integer testNo;
    private Double value;
    private String series;

    public Integer getTestNo() {
        return testNo;
    }

    public void setTestNo(Integer testNo) {
        this.testNo = testNo;
    }

    public Double getValue() {
        return value;
    }

    public void setValue(Double value) {
        this.value = value;
    }

    public String getSeries() {
        return series;
    }

    public void setSeries(String series) {
        this.series = series;
    }
}
