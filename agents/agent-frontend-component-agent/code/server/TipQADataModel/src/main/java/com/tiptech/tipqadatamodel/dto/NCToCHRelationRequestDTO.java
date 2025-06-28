// LINT_TAG A63009D15C30DDFD3239A1007B50190BCE896E113E08457ABEA30162599A606E
package com.tiptech.tipqadatamodel.dto;

import java.util.Map;
import java.util.Set;

/**
 *
 * @author sanjatul
 */
public class NCToCHRelationRequestDTO {
    private String businessUnit;
    private String ncNumber;
    private String ncLocation;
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

    public String getNcNumber() {
        return ncNumber;
    }

    public void setNcNumber(String ncNumber) {
        this.ncNumber = ncNumber;
    }

    public String getNcLocation() {
        return ncLocation;
    }

    public void setNcLocation(String ncLocation) {
        this.ncLocation = ncLocation;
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
