// LINT_TAG 21AB57CE72C755948B04649A13970EAE2E5C528918F2DCD8CB2DBD0B5F93234
package com.tiptech.tipqadatamodel.dto;

public class GtReprintReceiptsRequestDTO extends BaseRequestDTO {
    private String toolNum;
    private String loginId;
    private String gtype;
    private String transaction;
    private String reportOption;
    private boolean showSqlQuery;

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

    public boolean getShowSqlQuery() {
        return showSqlQuery;
    }

    public void setShowSqlQuery(boolean showSqlQuery) {
        this.showSqlQuery = showSqlQuery;
    }
}
