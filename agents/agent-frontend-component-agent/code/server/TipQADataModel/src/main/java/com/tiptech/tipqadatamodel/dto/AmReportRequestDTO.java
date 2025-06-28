package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class AmReportRequestDTO {
    private long amsn;
    private List<Long> amsnList;
    private String reportType;
    private String selectedLetters[];
    private String reportOption;
    private boolean includePopUpInformation;
    private boolean printRelatedAttachments;
    private boolean showSqlQueryOnReport;
    private boolean headerImage;
    private boolean includeSerials;
    private boolean includeNonSerials;
    private boolean onlySelectedLines;
    private String amBusinessUnit;
    private String amNumber;
    private String reportBusinessUnit;

    public long getAmsn() { return amsn; }

    public void setAmsn(long amsn) { this.amsn = amsn; }

    public List<Long> getAmsnList() { return amsnList; }

    public void setAmsnList(List<Long> amsnList) { this.amsnList = amsnList; }

    public String getReportType() { return reportType; }

    public void setReportType(String reportType) { this.reportType = reportType; }

    public String[] getSelectedLetters() { return selectedLetters; }

    public void setSelectedLetters(String[] selectedLetters) { this.selectedLetters = selectedLetters; }

    public String getReportOption() { return reportOption; }

    public void setReportOption(String reportOption) { this.reportOption = reportOption; }

    public boolean isIncludePopUpInformation() { return includePopUpInformation; }

    public void setIncludePopUpInformation(boolean includePopUpInformation) { this.includePopUpInformation = includePopUpInformation; }

    public boolean isPrintRelatedAttachments() { return printRelatedAttachments; }

    public void setPrintRelatedAttachments(boolean printRelatedAttachments) { this.printRelatedAttachments = printRelatedAttachments; }

    public boolean isShowSqlQueryOnReport() { return showSqlQueryOnReport; }

    public void setShowSqlQueryOnReport(boolean showSqlQueryOnReport) { this.showSqlQueryOnReport = showSqlQueryOnReport; }

    public boolean isHeaderImage() { return headerImage; }

    public void setHeaderImage(boolean headerImage) { this.headerImage = headerImage; }

    public boolean isIncludeSerials() { return includeSerials; }

    public void setIncludeSerials(boolean includeSerials) { this.includeSerials = includeSerials; }

    public boolean isIncludeNonSerials() { return includeNonSerials; }

    public void setIncludeNonSerials(boolean includeNonSerials) { this.includeNonSerials = includeNonSerials; }

    public boolean isOnlySelectedLines() { return onlySelectedLines; }

    public void setOnlySelectedLines(boolean onlySelectedLines) { this.onlySelectedLines = onlySelectedLines; }

    public String getAmBusinessUnit() { return amBusinessUnit; }

    public void setAmBusinessUnit(String amBusinessUnit) { this.amBusinessUnit = amBusinessUnit; }

    public String getAmNumber() { return amNumber; }

    public void setAmNumber(String amNumber) { this.amNumber = amNumber; }

    public String getReportBusinessUnit() { return reportBusinessUnit; }

    public void setReportBusinessUnit(String reportBusinessUnit) { this.reportBusinessUnit = reportBusinessUnit; }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getAmBusinessUnit() == null) {
            String message = "AM request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getAmBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
