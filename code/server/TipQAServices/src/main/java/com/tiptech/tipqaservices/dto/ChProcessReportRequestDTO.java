// LINT_TAG 5E2FAD778A921425F55A13AC01430F5FDDAEC6FCC98A060ABB50D6BD44AC7C43
package com.tiptech.tipqaservices.dto;

import java.util.List;

public class ChProcessReportRequestDTO {

    private String businessUnit;
    private List<Long> chList;
    private String reportOption;
    private String reportType;
    private boolean printAttach;
    private boolean headerImage;
    private boolean showSql;

    public ChProcessReportRequestDTO() {
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public List<Long> getChList() {
        return chList;
    }

    public void setChList(List<Long> chList) {
        this.chList = chList;
    }

    public String getReportOption() {
        return reportOption;
    }

    public void setReportOption(String reportOption) {
        this.reportOption = reportOption;
    }

    public String getReportType() {
        return reportType;
    }

    public void setReportType(String reportType) {
        this.reportType = reportType;
    }

    public boolean isPrintAttach() {
        return printAttach;
    }

    public void setPrintAttach(boolean printAttach) {
        this.printAttach = printAttach;
    }

    public boolean isHeaderImage() {
        return headerImage;
    }

    public void setHeaderImage(boolean headerImage) {
        this.headerImage = headerImage;
    }

    public boolean isShowSql() {
        return showSql;
    }

    public void setShowSql(boolean showSql) {
        this.showSql = showSql;
    }
}
