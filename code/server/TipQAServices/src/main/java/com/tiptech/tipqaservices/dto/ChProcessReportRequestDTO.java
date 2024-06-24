// LINT_TAG 7804E66F8897A60B435CB3673691F557362C974E9F2878C571C8C87EA5AAFA4A
package com.tiptech.tipqaservices.dto;

import java.util.List;

public class ChProcessReportRequestDTO {

    private String businessUnit;
    private List<Long> chList;
    private String reportOption;
    private String reportType;
    private boolean printAttach;
    private boolean headerImage;

    private boolean includePopUpInformation;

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

    public boolean isIncludePopUpInformation() {
        return includePopUpInformation;
    }

    public void setIncludePopUpInformation(boolean includePopUpInformation) {
        this.includePopUpInformation = includePopUpInformation;
    }
}
