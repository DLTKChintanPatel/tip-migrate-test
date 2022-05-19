// LINT_TAG 921F4FDD136E4C04D3FFC92454BE70D666921D227B44E20484E908CD2086B643
package com.tiptech.tipqadatamodel.dto;

public class GtReprintReceiptsRequestDTO extends BaseRequestDTO {
    private String toolNum;
    private String loginId;
    private String gtype;
    private String transaction;
    private String reportOption;
    private boolean showSqlQuery;
    private boolean isReportTypePDF;

    public String getGtype() {
        return gtype;
    }

    public void setGtype(String gtype) {
        this.gtype = gtype;
    }
    
    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getTransaction() {
        return transaction;
    }

    public void setTransaction(String transaction) {
        this.transaction = transaction;
    }

    public String getReportOption() {
        return reportOption;
    }

    public void setReportOption(String reportOption) {
        this.reportOption = reportOption;
    }

    public boolean getShowSqlQuery() { return showSqlQuery; }

    public void setShowSqlQuery(boolean showSqlQuery) { this.showSqlQuery = showSqlQuery; }
    public boolean isIsReportTypePDF() { return isReportTypePDF; }
    public void setIsReportTypePDF(boolean isReportTypePDF) { this.isReportTypePDF = isReportTypePDF; }
}
