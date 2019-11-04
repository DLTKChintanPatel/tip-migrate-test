// LINT_TAG 653D13C32ECE723EAC6CA12A124BCCDA4A6F18CABAAD342CA0393A948568983C
package com.tiptech.tipqadatamodel.dto;

public class CAToNCRelationRequestDTO {
    private String businessUnit;
    private String caNumber;
    private String caPartNumber;
    private String caLocation;
    private boolean showSqlQuery;
    private boolean isIsReportTypePDF;

    public boolean isIsReportTypePDF() {
        return isIsReportTypePDF;
    }

    public void setIsReportTypePDF(boolean isReportTypePDF) {
        isIsReportTypePDF = isReportTypePDF;
    }

    public boolean isShowSqlQuery() {
        return showSqlQuery;
    }

    public void setShowSqlQuery(boolean showSqlQuery) {
        this.showSqlQuery = showSqlQuery;
    }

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

    public String getCaPartNumber() {
        return caPartNumber;
    }

    public void setCaPartNumber(String caPartNumber) {
        this.caPartNumber = caPartNumber;
    }

    public String getCaLocation() {
        return caLocation;
    }

    public void setCaLocation(String caLocation) {
        this.caLocation = caLocation;
    }
}
