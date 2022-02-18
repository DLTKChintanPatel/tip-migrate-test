// LINT_TAG 1E912798D583D6D427D497B481F40E818075FD1BB2FC37CC7EE317FFAB927CFF
package com.tiptech.tipqadatamodel.dto;

import java.util.Map;
import java.util.Set;

public class CAToNCRelationRequestDTO {
    private String businessUnit;
    private String caNumber;
    private String caPartNumber;
    private String caLocation;
    private boolean showSqlQuery;
    private boolean isIsReportTypePDF;
    private Map<String, Set<String>> supplierSiteCodeMap;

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

    public Map<String, Set<String>> getSupplierSiteCodeMap() {
        return supplierSiteCodeMap;
    }

    public void setSupplierSiteCodeMap(Map<String, Set<String>> supplierSiteCodeMap) {
        this.supplierSiteCodeMap = supplierSiteCodeMap;
    }
}
