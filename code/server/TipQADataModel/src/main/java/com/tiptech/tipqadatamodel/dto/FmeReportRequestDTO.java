// LINT_TAG 5FF998F9DE1D4A7A62FDCC68F5CB919B8B15C8D0EB463A09BAB012ECEEE74DD
package com.tiptech.tipqadatamodel.dto;


import java.util.List;

public class FmeReportRequestDTO extends BaseRequestDTO{
    private long fmesn;
    private List<Long> fmesnList;
    private String reportType;
    private String reportBusinessUnit;
    private String reportOption;
    private boolean printRelatedAttachments;
    private boolean headerImage;
    private boolean includeTaskPlanning;

    public long getFmesn() {
        return fmesn;
    }

    public void setFmesn(long fmesn) {
        this.fmesn = fmesn;
    }

    public List<Long> getFmesnList() {
        return fmesnList;
    }

    public void setFmesnList(List<Long> fmesnList) {
        this.fmesnList = fmesnList;
    }

    public String getReportType() {
        return reportType;
    }

    public void setReportType(String reportType) {
        this.reportType = reportType;
    }

    public String getReportBusinessUnit() {
        return reportBusinessUnit;
    }

    public void setReportBusinessUnit(String reportBusinessUnit) {
        this.reportBusinessUnit = reportBusinessUnit;
    }

    public String getReportOption() {
        return reportOption;
    }

    public void setReportOption(String reportOption) {
        this.reportOption = reportOption;
    }

    public boolean isPrintRelatedAttachments() {
        return printRelatedAttachments;
    }

    public void setPrintRelatedAttachments(boolean printRelatedAttachments) {
        this.printRelatedAttachments = printRelatedAttachments;
    }

    public boolean isHeaderImage() {
        return headerImage;
    }

    public void setHeaderImage(boolean headerImage) {
        this.headerImage = headerImage;
    }

    public boolean isIncludeTaskPlanning() {
        return includeTaskPlanning;
    }

    public void setIncludeTaskPlanning(boolean includeTaskPlanning) {
        this.includeTaskPlanning = includeTaskPlanning;
    }
}