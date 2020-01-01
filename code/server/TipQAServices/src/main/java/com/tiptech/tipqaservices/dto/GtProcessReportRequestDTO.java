// LINT_TAG C50A2E62BB7CF200FAD47136AC2A697E056F3BF785579F7C469C2763DD1DE1A5

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

public class GtProcessReportRequestDTO extends BaseRequestDTO{
    private String toolNum;
    private String reportOption;
    private String measurements;
    private boolean includeDetailedMeasurement;
    private boolean includeInspectionCriteria;
    private boolean includeImageOnHeader;
    private boolean printRelatedAttachments;
    private boolean showSqlQueryOnReport;
    private boolean printResGrpBoxBeforeInspectionCriteria;
    private List<String> toolNumList;
    private String calType;
    private Long gtsn;
    private List<Long> gtsnList;

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getReportOption() {
        return reportOption;
    }

    public void setReportOption(String reportOption) {
        this.reportOption = reportOption;
    }

    public String getMeasurements() {
        return measurements;
    }

    public void setMeasurements(String measurements) {
        this.measurements = measurements;
    }

    public boolean isIncludeDetailedMeasurement() {
        return includeDetailedMeasurement;
    }

    public void setIncludeDetailedMeasurement(boolean includeDetailedMeasurement) {
        this.includeDetailedMeasurement = includeDetailedMeasurement;
    }

    public boolean isIncludeInspectionCriteria() {
        return includeInspectionCriteria;
    }

    public void setIncludeInspectionCriteria(boolean includeInspectionCriteria) {
        this.includeInspectionCriteria = includeInspectionCriteria;
    }

    public boolean isIncludeImageOnHeader() {
        return includeImageOnHeader;
    }

    public void setIncludeImageOnHeader(boolean includeImageOnHeader) {
        this.includeImageOnHeader = includeImageOnHeader;
    }

    public boolean isPrintRelatedAttachments() {
        return printRelatedAttachments;
    }

    public void setPrintRelatedAttachments(boolean printRelatedAttachments) {
        this.printRelatedAttachments = printRelatedAttachments;
    }

    public boolean isShowSqlQueryOnReport() {
        return showSqlQueryOnReport;
    }

    public void setShowSqlQueryOnReport(boolean showSqlQueryOnReport) {
        this.showSqlQueryOnReport = showSqlQueryOnReport;
    }

    public boolean isPrintResGrpBoxBeforeInspectionCriteria() {
        return printResGrpBoxBeforeInspectionCriteria;
    }

    public void setPrintResGrpBoxBeforeInspectionCriteria(boolean printResGrpBoxBeforeInspectionCriteria) {
        this.printResGrpBoxBeforeInspectionCriteria = printResGrpBoxBeforeInspectionCriteria;
    }

    public List<String> getToolNumList() {
        return toolNumList;
    }

    public void setToolNumList(List<String> toolNumList) {
        this.toolNumList = toolNumList;
    }

    public String getCalType() {
        return calType;
    }

    public void setCalType(String calType) {
        this.calType = calType;
    }

    public Long getGtsn() {
        return gtsn;
    }

    public void setGtsn(Long gtsn) {
        this.gtsn = gtsn;
    }

    public List<Long> getGtsnList() {
        return gtsnList;
    }

    public void setGtsnList(List<Long> gtsnList) {
        this.gtsnList = gtsnList;
    }
}
