// LINT_TAG A1A2D0567E1A6DCB266FD836512ACBEFCDBE80A79EA897103239C03BFCFE69D
package com.tiptech.tipqadatamodel.dto;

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
}
