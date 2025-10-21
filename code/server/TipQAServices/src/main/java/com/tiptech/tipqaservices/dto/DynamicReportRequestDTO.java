package com.tiptech.tipqaservices.dto;

import java.util.List;

public class DynamicReportRequestDTO {
    private String reportHeader;
    private String reportFooter;
    private List<DynamicReportColumnDTO> columns;
    private List<DynamicReportDataDTO> data;
    private Integer totalBandWidth;

    public DynamicReportRequestDTO() {}

    public String getReportHeader() {
        return reportHeader;
    }

    public void setReportHeader(String reportHeader) {
        this.reportHeader = reportHeader;
    }

    public String getReportFooter() {
        return reportFooter;
    }

    public void setReportFooter(String reportFooter) {
        this.reportFooter = reportFooter;
    }

    public List<DynamicReportColumnDTO> getColumns() {
        return columns;
    }

    public void setColumns(List<DynamicReportColumnDTO> columns) {
        this.columns = columns;
    }

    public List<DynamicReportDataDTO> getData() {
        return data;
    }

    public void setData(List<DynamicReportDataDTO> data) {
        this.data = data;
    }

    public Integer getTotalBandWidth() {
        return totalBandWidth;
    }

    public void setTotalBandWidth(Integer totalBandWidth) {
        this.totalBandWidth = totalBandWidth;
    }
}