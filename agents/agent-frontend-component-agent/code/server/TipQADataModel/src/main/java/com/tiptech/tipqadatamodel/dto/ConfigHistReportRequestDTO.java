// LINT_TAG ABE21979BD9CD7870981EB1486CA1AEEBA264BB81E2BAC523A63BE4A5B40AB97
package com.tiptech.tipqadatamodel.dto;

public class ConfigHistReportRequestDTO {
    String businessUnit;
    String reportType;
    Boolean includeNcs;
    Boolean generateLabelFiles;
    Boolean includeComments;
    Boolean includeCustomSerialNum;
    Boolean includePartDesc;
    Boolean includeImageHeader;
    String reportOptionConfig;
    String reportOptionDevice;
    String serialNumber;
    String partNumber;
    String lotCode;
    String heatCode;
    String dateCode;
    String traceCode;
    String workOrder;
    String reportSetupType;
    long levelLimit;
    Boolean limitNoOfLvls;

    public long getLevelLimit() {
        return levelLimit;
    }

    public void setLevelLimit(long levelLimit) {
        this.levelLimit = levelLimit;
    }

    public Boolean getLimitNoOfLvls() {
        return limitNoOfLvls;
    }

    public void setLimitNoOfLvls(Boolean limitNoOfLvls) {
        this.limitNoOfLvls = limitNoOfLvls;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getReportType() {
        return reportType;
    }

    public void setReportType(String reportType) {
        this.reportType = reportType;
    }

    public Boolean getIncludeNcs() {
        return includeNcs;
    }

    public void setIncludeNcs(Boolean includeNcs) {
        this.includeNcs = includeNcs;
    }


    public Boolean getIncludeComments() {
        return includeComments;
    }

    public void setIncludeComments(Boolean includeComments) {
        this.includeComments = includeComments;
    }


    public Boolean getIncludePartDesc() {
        return includePartDesc;
    }

    public void setIncludePartDesc(Boolean includePartDesc) {
        this.includePartDesc = includePartDesc;
    }


    public String getReportOptionConfig() {
        return reportOptionConfig;
    }

    public void setReportOptionConfig(String reportOptionConfig) {
        this.reportOptionConfig = reportOptionConfig;
    }

    public String getReportOptionDevice() {
        return reportOptionDevice;
    }

    public void setReportOptionDevice(String reportOptionDevice) {
        this.reportOptionDevice = reportOptionDevice;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getHeatCode() {
        return heatCode;
    }

    public void setHeatCode(String heatCode) {
        this.heatCode = heatCode;
    }

    public String getDateCode() {
        return dateCode;
    }

    public void setDateCode(String dateCode) {
        this.dateCode = dateCode;
    }

    public String getTraceCode() {
        return traceCode;
    }

    public void setTraceCode(String traceCode) {
        this.traceCode = traceCode;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public Boolean getGenerateLabelFiles() {
        return generateLabelFiles;
    }

    public void setGenerateLabelFiles(Boolean generateLabelFiles) {
        this.generateLabelFiles = generateLabelFiles;
    }

    public Boolean getIncludeCustomSerialNum() {
        return includeCustomSerialNum;
    }

    public void setIncludeCustomSerialNum(Boolean includeCustomSerialNum) {
        this.includeCustomSerialNum = includeCustomSerialNum;
    }

    public Boolean getIncludeImageHeader() {
        return includeImageHeader;
    }

    public void setIncludeImageHeader(Boolean includeImageHeader) {
        this.includeImageHeader = includeImageHeader;
    }

    public String getReportSetupType() {
        return reportSetupType;
    }

    public void setReportSetupType(String reportSetupType) {
        this.reportSetupType = reportSetupType;
    }
}
