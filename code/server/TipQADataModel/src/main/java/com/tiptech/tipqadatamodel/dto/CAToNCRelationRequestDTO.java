// LINT_TAG F1E3F42A696D5B07914EC5D6A4924B94052428AE966C6A4E4AEC902721A2BE74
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
