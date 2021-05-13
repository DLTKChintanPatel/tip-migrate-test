// LINT_TAG E8EB0BAB80B19417DA2F52A6BD6F94BD645CCBCB0243A77CA6425217BCFE87DF
package com.tiptech.tipqadatamodel.dto;


import java.util.List;

public class FmeReportRequestDTO extends BaseRequestDTO{
    private long fmesn;
    private List<Long> fmesnList;
    private String reportType;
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