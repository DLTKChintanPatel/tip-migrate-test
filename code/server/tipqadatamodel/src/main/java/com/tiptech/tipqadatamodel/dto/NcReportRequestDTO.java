// LINT_TAG 4ABB3DED92BB8E5E51CBB042D3CD1B3108ADE77E4947E679B05B61E39AAD2ED3
package com.tiptech.tipqadatamodel.dto;


import java.util.List;
import java.util.Map;

public class NcReportRequestDTO {
    private String businessUnit;
    private long ncsn;
    private List<Long> ncsnList;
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
    private boolean customerReportable;
    private boolean lineNumReqInDisc;
    private boolean lineNumReqInDisp;
    private boolean lineNumReqInCaco;
    private boolean lineNumReqInCls;
    private boolean lineNumReqInIdent;



    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public void setNcsnList(List<Long> ncsnList) {
        this.ncsnList = ncsnList;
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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public long getNcsn() {
        return ncsn;
    }

    public List<Long> getNcsnList() {
        return ncsnList;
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

    public boolean isCustomerReportable() {
        return customerReportable;
    }

    public void setCustomerReportable(boolean customerReportable) {
        this.customerReportable = customerReportable;
    }

    public boolean isLineNumReqInDisc() {
        return lineNumReqInDisc;
    }

    public void setLineNumReqInDisc(boolean lineNumReqInDisc) {
        this.lineNumReqInDisc = lineNumReqInDisc;
    }

    public boolean isLineNumReqInDisp() {
        return lineNumReqInDisp;
    }

    public void setLineNumReqInDisp(boolean lineNumReqInDisp) {
        this.lineNumReqInDisp = lineNumReqInDisp;
    }

    public boolean isLineNumReqInCaco() {
        return lineNumReqInCaco;
    }

    public void setLineNumReqInCaco(boolean lineNumReqInCaco) {
        this.lineNumReqInCaco = lineNumReqInCaco;
    }

    public boolean isLineNumReqInCls() {
        return lineNumReqInCls;
    }

    public boolean isLineNumReqInIdent() {
        return lineNumReqInIdent;
    }

    public void setLineNumReqInIdent(boolean lineNumReqInIdent) {
        this.lineNumReqInIdent = lineNumReqInIdent;
    }

    public void setLineNumReqInCls(boolean lineNumReqInCls) {
        this.lineNumReqInCls = lineNumReqInCls;
    }


    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
       
        result = true;
        return result;
    }
}