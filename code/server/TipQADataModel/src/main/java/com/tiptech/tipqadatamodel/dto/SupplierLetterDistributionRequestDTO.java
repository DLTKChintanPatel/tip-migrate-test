/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author mob
 */
public class SupplierLetterDistributionRequestDTO extends BaseRequestDTO {
    private String ratingMonth;
    private String ratingYear;
    private Boolean limitRatingPeriodCurrYear;  //to current year
    private Boolean includeMonthsForNoActivity;
    private Boolean useSupplierReportSetupDest;
    private String letterSetupType;

    public String getRatingMonth() {
        return ratingMonth;
    }

    public void setRatingMonth(String ratingMonth) {
        this.ratingMonth = ratingMonth;
    }

    public String getRatingYear() {
        return ratingYear;
    }

    public void setRatingYear(String ratingYear) {
        this.ratingYear = ratingYear;
    }

    public Boolean getLimitRatingPeriodCurrYear() {
        return limitRatingPeriodCurrYear;
    }

    public void setLimitRatingPeriodCurrYear(Boolean limitRatingPeriodCurrYear) {
        this.limitRatingPeriodCurrYear = limitRatingPeriodCurrYear;
    }

    public Boolean getIncludeMonthsForNoActivity() {
        return includeMonthsForNoActivity;
    }

    public void setIncludeMonthsForNoActivity(Boolean includeMonthsForNoActivity) {
        this.includeMonthsForNoActivity = includeMonthsForNoActivity;
    }

    public Boolean getUseSupplierReportSetupDest() {
        return useSupplierReportSetupDest;
    }

    public void setUseSupplierReportSetupDest(Boolean useSupplierReportSetupDest) {
        this.useSupplierReportSetupDest = useSupplierReportSetupDest;
    }

    public String getLetterSetupType() {
        return letterSetupType;
    }

    public void setLetterSetupType(String letterSetupType) {
        this.letterSetupType = letterSetupType;
    }

    public Boolean getIncludeImageOnHeader() {
        return includeImageOnHeader;
    }

    public void setIncludeImageOnHeader(Boolean includeImageOnHeader) {
        this.includeImageOnHeader = includeImageOnHeader;
    }

    public String getReportOption() {
        return reportOption;
    }

    public void setReportOption(String reportOption) {
        this.reportOption = reportOption;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSupplierType() {
        return supplierType;
    }

    public void setSupplierType(String supplierType) {
        this.supplierType = supplierType;
    }

    public String getDestinationGroup() {
        return DestinationGroup;
    }

    public void setDestinationGroup(String DestinationGroup) {
        this.DestinationGroup = DestinationGroup;
    }

    public String getMrpStatus() {
        return mrpStatus;
    }

    public void setMrpStatus(String mrpStatus) {
        this.mrpStatus = mrpStatus;
    }

    public String getSrCategory() {
        return srCategory;
    }

    public void setSrCategory(String srCategory) {
        this.srCategory = srCategory;
    }
    private Boolean includeImageOnHeader;
    private String reportOption;  //Supplier or SiteCode
    private String supplier;
    private String supplierType;
    private String DestinationGroup;
    private String mrpStatus;
    private String srCategory;
    
}
