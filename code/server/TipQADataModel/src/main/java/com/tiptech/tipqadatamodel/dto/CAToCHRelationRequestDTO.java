// LINT_TAG ABC17F2763773C8B74F9E64CEB442CF4637087A1FB200E7785A17E31C9003E68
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
