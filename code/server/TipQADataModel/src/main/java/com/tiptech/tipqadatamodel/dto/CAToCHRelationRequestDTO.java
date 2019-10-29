// LINT_TAG 1D0BAB35C00D6C446CBF50747896D4BF29DE28605F62CF3402EFD5CA07C2DE33
package com.tiptech.tipqadatamodel.dto;


public class CAToCHRelationRequestDTO {
    private String businessUnit;
    private String caNumber;
    private String caLocation;
    private boolean showSqlQuery;
    private boolean isReportTypePDF;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getCaNumber() {
        return caNumber;
    }

    public void setCaNumber(String caNumber) {
        this.caNumber = caNumber;
    }

    public String getCaLocation() {
        return caLocation;
    }

    public void setCaLocation(String caLocation) {
        this.caLocation = caLocation;
    }

    public boolean isShowSqlQuery() {
        return showSqlQuery;
    }

    public void setShowSqlQuery(boolean showSqlQuery) {
        this.showSqlQuery = showSqlQuery;
    }

    public boolean getIsReportTypePDF() {
        return isReportTypePDF;
    }

    public void setReportTypePDF(boolean reportTypePDF) {
        isReportTypePDF = reportTypePDF;
    }
}
