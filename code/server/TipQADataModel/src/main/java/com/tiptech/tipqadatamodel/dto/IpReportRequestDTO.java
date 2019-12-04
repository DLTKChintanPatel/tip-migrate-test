// LINT_TAG E7FF7FFF806BC91CBB035F26C394C2BA85A06A53603976035DA323AEB817F196
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class IpReportRequestDTO {
    private String businessUnit;
    private String reportOption;
    private String reportLayout;
    private boolean includeCriteria;
    private boolean includeMeasurement;
    private boolean measurementInCriteria;
    private boolean printAttachment;
    private boolean includeGraphicImage;
    private boolean includeToolNumberList;
    private boolean showSqlQuery;
    private long ipsn;
    private List<Long> ipsnList;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getReportOption() {
        return reportOption;
    }

    public void setReportOption(String reportOption) {
        this.reportOption = reportOption;
    }

    public String getReportLayout() {
        return reportLayout;
    }

    public void setReportLayout(String reportLayout) {
        this.reportLayout = reportLayout;
    }

    public boolean isIncludeCriteria() {
        return includeCriteria;
    }

    public void setIncludeCriteria(boolean includeCriteria) {
        this.includeCriteria = includeCriteria;
    }

    public boolean isIncludeMeasurement() {
        return includeMeasurement;
    }

    public void setIncludeMeasurement(boolean includeMeasurement) {
        this.includeMeasurement = includeMeasurement;
    }

    public boolean isMeasurementInCriteria() {
        return measurementInCriteria;
    }

    public void setMeasurementInCriteria(boolean measurementInCriteria) {
        this.measurementInCriteria = measurementInCriteria;
    }

    public boolean isPrintAttachment() {
        return printAttachment;
    }

    public void setPrintAttachment(boolean printAttachment) {
        this.printAttachment = printAttachment;
    }

    public boolean isIncludeGraphicImage() {
        return includeGraphicImage;
    }

    public void setIncludeGraphicImage(boolean includeGraphicImage) {
        this.includeGraphicImage = includeGraphicImage;
    }

    public boolean isShowSqlQuery() {
        return showSqlQuery;
    }

    public void setShowSqlQuery(boolean showSqlQuery) {
        this.showSqlQuery = showSqlQuery;
    }

    public boolean isIncludeToolNumberList() {
        return includeToolNumberList;
    }

    public void setIncludeToolNumberList(boolean includeToolNumberList) {
        this.includeToolNumberList = includeToolNumberList;
    }

    public long getIpsn() {
        return ipsn;
    }

    public void setIpsn(long ipsn) {
        this.ipsn = ipsn;
    }

    public List<Long> getIpsnList() {
        return ipsnList;
    }

    public void setIpsnList(List<Long> ipsnList) {
        this.ipsnList = ipsnList;
    }

    public boolean validate() throws Exception {
        if (this.getBusinessUnit() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        return true;
    }


}
