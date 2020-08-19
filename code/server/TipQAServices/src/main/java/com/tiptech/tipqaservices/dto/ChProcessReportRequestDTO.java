// LINT_TAG 230E3B60BBE56E6237F29ED14F656E2EF582E56C7F6620B4681F60883592F6B3
package com.tiptech.tipqaservices.dto;

import java.util.List;

public class ChProcessReportRequestDTO {

    private String businessUnit;
    private List<Long> chList;
    private String reportOption;
    private String reportType;
    private boolean printAttach;
    private boolean headerImage;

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
}
