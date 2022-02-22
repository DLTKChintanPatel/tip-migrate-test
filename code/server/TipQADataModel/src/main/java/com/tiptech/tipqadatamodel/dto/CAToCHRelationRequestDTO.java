// LINT_TAG AF02EF7B4BA828AFEAFB0ECE9796E111635C3DA8E85124122A4E9DEC594537E7
package com.tiptech.tipqadatamodel.dto;


import java.util.Map;
import java.util.Set;

public class CAToCHRelationRequestDTO {
    private String businessUnit;
    private String caNumber;
    private String caLocation;
    private boolean showSqlQuery;
    private boolean isReportTypePDF;
    private Map<String, Set<String>> supplierSiteCodeMap;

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

    public Map<String, Set<String>> getSupplierSiteCodeMap() {
        return supplierSiteCodeMap;
    }

    public void setSupplierSiteCodeMap(Map<String, Set<String>> supplierSiteCodeMap) {
        this.supplierSiteCodeMap = supplierSiteCodeMap;
    }
}
