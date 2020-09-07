// LINT_TAG D9D3036BAA2BB802D5CB965844D67A3B5F0577DB1EBEC413DD42F0147A8D1707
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
