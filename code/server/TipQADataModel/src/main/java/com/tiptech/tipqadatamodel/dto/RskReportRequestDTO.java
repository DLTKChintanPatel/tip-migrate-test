// LINT_TAG 3E8D1B8BD2C4AEA602A5C622E88B6CA7857661F323DDAA5BE1262B841EEE7FE1
package com.tiptech.tipqadatamodel.dto;


import java.util.List;

public class RskReportRequestDTO extends BaseRequestDTO{
    private long rsksn;
    private List<Long> rsksnList;
    private String reportType;
    private String reportOption;
    private boolean printRelatedAttachments;
    private boolean headerImage;
    private boolean includeTaskPlanning;

    public long getRsksn() {
        return rsksn;
    }

    public void setRsksn(long rsksn) {
        this.rsksn = rsksn;
    }

    public List<Long> getRsksnList() {
        return rsksnList;
    }

    public void setRsksnList(List<Long> rsksnList) {
        this.rsksnList = rsksnList;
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