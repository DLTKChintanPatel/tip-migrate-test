// LINT_TAG 6543794B989560ECA7A62C12A3B552BCE46A853205D9067FE82852060724E57B
package com.tiptech.tipqadatamodel.dto;


import java.util.List;

public class RskReportRequestDTO extends BaseRequestDTO{
    private long rsksn;
    private List<Long> rsksnList;
    private String reportType;
    private String reportBusinessUnit;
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