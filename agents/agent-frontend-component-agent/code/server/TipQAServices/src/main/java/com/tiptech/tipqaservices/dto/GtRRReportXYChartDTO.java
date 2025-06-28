// LINT_TAG 9AB4AB949D793691057A9271B5350095CFBD20BCCCD5DCE9CE3ED9119AC49FB3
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
