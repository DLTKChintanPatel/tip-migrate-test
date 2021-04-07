// LINT_TAG 9CE83D16F3EF2CF9A188A058051B41530109F7A6A421934AE6EECA85D27D98A6
package com.tiptech.tipqadatamodel.dto;

import java.util.List;


public class CaReportRequestDTO {
    private long casn;
    private List<Long> casnList;
    private String reportType;
    private List<String> selectedLetters;
    private String reportOption;
    private boolean includePopUpInformation;
    private boolean printRelatedAttachments;
    private boolean showSqlQueryOnReport;
    private boolean useEmail;
    private boolean headerImage;
    private boolean showSubassy;
    private boolean includeSerials;
    private boolean includeNonSerials;
    private boolean onlySelectedLines;
    private String caBusinessUnit;
    private String caNumber;
    private String reportBusinessUnit;

    public String getCaNumber() {
        return caNumber;
    }

    public void setCaNumber(String caNumber) {
        this.caNumber = caNumber;
    }

    public void setCasn(long casn) {
        this.casn = casn;
    }

    public void setCasnList(List<Long> casnList) {
        this.casnList = casnList;
    }

    public void setReportType(String reportType) {
        this.reportType = reportType;
    }

    public void setSelectedLetters(List<String> selectedLetters) {
        this.selectedLetters = selectedLetters;
    }

    public void setReportOption(String reportOption) {
        this.reportOption = reportOption;
    }

    public void setIncludePopUpInformation(boolean includePopUpInformation) {
        this.includePopUpInformation = includePopUpInformation;
    }

    public void setPrintRelatedAttachments(boolean printRelatedAttachments) {
        this.printRelatedAttachments = printRelatedAttachments;
    }

    public void setShowSqlQueryOnReport(boolean showSqlQueryOnReport) {
        this.showSqlQueryOnReport = showSqlQueryOnReport;
    }

    public void setUseEmail(boolean useEmail) {
        this.useEmail = useEmail;
    }

    public void setHeaderImage(boolean headerImage) {
        this.headerImage = headerImage;
    }

    public void setShowSubassy(boolean showSubassy) {
        this.showSubassy = showSubassy;
    }

    public void setIncludeSerials(boolean includeSerials) {
        this.includeSerials = includeSerials;
    }

    public void setIncludeNonSerials(boolean includeNonSerials) {
        this.includeNonSerials = includeNonSerials;
    }

    public void setOnlySelectedLines(boolean onlySelectedLines) {
        this.onlySelectedLines = onlySelectedLines;
    }

    public long getCasn() {
        return casn;
    }

    public List<Long> getCasnList() {
        return casnList;
    }

    public String getReportType() {
        return reportType;
    }

    public List<String> getSelectedLetters() {
        return selectedLetters;
    }

    public String getReportOption() {
        return reportOption;
    }

    public boolean isIncludePopUpInformation() {
        return includePopUpInformation;
    }

    public boolean isPrintRelatedAttachments() {
        return printRelatedAttachments;
    }

    public boolean isShowSqlQueryOnReport() {
        return showSqlQueryOnReport;
    }

    public boolean isUseEmail() {
        return useEmail;
    }

    public boolean isHeaderImage() {
        return headerImage;
    }

    public boolean isShowSubassy() {
        return showSubassy;
    }

    public boolean isIncludeSerials() {
        return includeSerials;
    }

    public boolean isIncludeNonSerials() {
        return includeNonSerials;
    }

    public boolean isOnlySelectedLines() {
        return onlySelectedLines;
    }

    public String getCaBusinessUnit() {
        return caBusinessUnit;
    }

    public void setCaBusinessUnit(String caBusinessUnit) {
        this.caBusinessUnit = caBusinessUnit;
    }

    public String getReportBusinessUnit() {
        return reportBusinessUnit;
    }

    public void setReportBusinessUnit(String reportBusinessUnit) {
        this.reportBusinessUnit = reportBusinessUnit;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getCaBusinessUnit() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getCaBusinessUnit();
            throw new IllegalArgumentException(message);
        }
       
        result = true;
        return result;
    }
}
