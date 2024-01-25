// LINT_TAG E07820BDDAF2CAD2AD6CF5135E6EEF19037A6623F23B4430F1E7F90062FCF8A4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Map;
import java.util.Set;

/**
 *
 * @author samiulislam
 */
public class CAToAMRelationRequestDTO {
    private String businessUnit;
    private String caNumber;
    private String caLocation;
    private String caPartNumber;
    private boolean showSqlQuery;
    private boolean isReportTypePDF;
    private Map<String, Set<String>> supplierSiteCodeMap;

    public boolean isIsReportTypePDF() {
        return isReportTypePDF;
    }

    public void setIsReportTypePDF(boolean isReportTypePDF) {
        this.isReportTypePDF = isReportTypePDF;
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

    public String getCaLocation() {
        return caLocation;
    }

    public void setCaLocation(String caLocation) {
        this.caLocation = caLocation;
    }

    public String getCaPartNumber() {
        return caPartNumber;
    }

    public void setCaPartNumber(String caPartNumber) {
        this.caPartNumber = caPartNumber;
    }

    public boolean isShowSqlQuery() {
        return showSqlQuery;
    }

    public void setShowSqlQuery(boolean showSqlQuery) {
        this.showSqlQuery = showSqlQuery;
    }

    public Map<String, Set<String>> getSupplierSiteCodeMap() {
        return supplierSiteCodeMap;
    }

    public void setSupplierSiteCodeMap(Map<String, Set<String>> supplierSiteCodeMap) {
        this.supplierSiteCodeMap = supplierSiteCodeMap;
    }
}
