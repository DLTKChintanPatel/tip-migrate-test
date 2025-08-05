// LINT_TAG 184D547470803AFB7F49AFCBF66D7C09A5F584BA366290CA56291913D71F04DF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class ReceivingInspectionRecordRequestDTO  extends BaseDTO{
   
     private long risn;
     private String businessUnit;
     private String reportOption;
     private String measurements;
     private boolean includeDetailedMeasurement;
     private boolean includeInspectionCriteria;
     private boolean includePurchasingDetail;
     private boolean includeToolNumbersList;
     private boolean includeImageOnHeader;
     private boolean printRelatedAttachments;
     private boolean printBarcodeForEachSN;
     private boolean showSqlQueryOnReport;
     private boolean printOnlyCriteria;
     private List<Long> risnList;
     
    public ReceivingInspectionRecordRequestDTO() {
    }
   
    public long getRisn() {
        return risn;
    }

    public void setRisn(long risn) {
        this.risn = risn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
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

    public boolean isIncludePurchasingDetail() {
        return includePurchasingDetail;
    }

    public void setIncludePurchasingDetail(boolean includePurchasingDetail) {
        this.includePurchasingDetail = includePurchasingDetail;
    }

    public boolean isIncludeToolNumbersList() {
        return includeToolNumbersList;
    }

    public void setIncludeToolNumbersList(boolean includeToolNumbersList) {
        this.includeToolNumbersList = includeToolNumbersList;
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

    public boolean isPrintBarcodeForEachSN() {
        return printBarcodeForEachSN;
    }

    public void setPrintBarcodeForEachSN(boolean printBarcodeForEachSN) {
        this.printBarcodeForEachSN = printBarcodeForEachSN;
    }

    public boolean isShowSqlQueryOnReport() {
        return showSqlQueryOnReport;
    }

    public void setShowSqlQueryOnReport(boolean showSqlQueryOnReport) {
        this.showSqlQueryOnReport = showSqlQueryOnReport;
    }

    public List<Long> getRisnList() {
        return risnList;
    }

    public void setRisnList(List<Long> risnList) {
        this.risnList = risnList;
    }

    public boolean getPrintOnlyCriteria() {
        return printOnlyCriteria;
    }

    public void setPrintOnlyCriteria(boolean printOnlyCriteria) {
        this.printOnlyCriteria = printOnlyCriteria;
    }

}
