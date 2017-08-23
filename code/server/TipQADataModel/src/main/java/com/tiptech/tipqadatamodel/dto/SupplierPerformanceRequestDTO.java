/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.EnumTypes.SUPPLIER_PERFORMANCE_BY_MONTH_TYPE;
import com.tiptech.tipqadatamodel.util.EnumTypes.SUPPLIER_PERFORMANCE_BY_PROCESS_TYPE;
import com.tiptech.tipqadatamodel.util.EnumTypes.SUPPLIER_PERFORMANCE_BY_RATING_TYPE;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

/**
 *
 * @author mob
 */
public class SupplierPerformanceRequestDTO extends BaseRequestDTO {
    private String businessUnit;
    private Boolean ratingBySupplier;
    private Boolean ratingByPartNumber;
    private Boolean ratingByCommodityCode;
    private String supplier;
    private String siteCode;
    private String srCategoryPartNumber;
    private String srCategoryCommodity;
    private String partNumber;
    private String commodityCode;
    private String printGroup;
    private SUPPLIER_PERFORMANCE_BY_MONTH_TYPE monthType;
    private String ratingMonth;
    private String ratingYear;
    private SUPPLIER_PERFORMANCE_BY_RATING_TYPE ratingType;
    private Boolean includeSiteLevelRating;
    private Boolean includeChildSuppliers;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date fromDate;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date toDate;
    private SUPPLIER_PERFORMANCE_BY_PROCESS_TYPE processType;
    private Boolean debugMode;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Boolean getRatingBySupplier() {
        return ratingBySupplier;
    }

    public void setRatingBySupplier(Boolean ratingBySupplier) {
        this.ratingBySupplier = ratingBySupplier;
    }

    public Boolean getRatingByPartNumber() {
        return ratingByPartNumber;
    }

    public void setRatingByPartNumber(Boolean ratingByPartNumber) {
        this.ratingByPartNumber = ratingByPartNumber;
    }

    public Boolean getRatingByCommodityCode() {
        return ratingByCommodityCode;
    }

    public void setRatingByCommodityCode(Boolean ratingByCommodityCode) {
        this.ratingByCommodityCode = ratingByCommodityCode;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getSrCategoryPartNumber() {
        return srCategoryPartNumber;
    }

    public void setSrCategoryPartNumber(String srCategoryPartNumber) {
        this.srCategoryPartNumber = srCategoryPartNumber;
    }

    public String getSrCategoryCommodity() {
        return srCategoryCommodity;
    }

    public void setSrCategoryCommodity(String srCategoryCommodity) {
        this.srCategoryCommodity = srCategoryCommodity;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getCommodityCode() {
        return commodityCode;
    }

    public void setCommodityCode(String commodityCode) {
        this.commodityCode = commodityCode;
    }

    public String getPrintGroup() {
        return printGroup;
    }

    public void setPrintGroup(String printGroup) {
        this.printGroup = printGroup;
    }

    public SUPPLIER_PERFORMANCE_BY_MONTH_TYPE getMonthType() {
        return monthType;
    }

    public void setMonthType(SUPPLIER_PERFORMANCE_BY_MONTH_TYPE monthType) {
        this.monthType = monthType;
    }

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

    public SUPPLIER_PERFORMANCE_BY_RATING_TYPE getRatingType() {
        return ratingType;
    }

    public void setRatingType(SUPPLIER_PERFORMANCE_BY_RATING_TYPE ratingType) {
        this.ratingType = ratingType;
    }

    public Boolean getIncludeSiteLevelRating() {
        return includeSiteLevelRating;
    }

    public void setIncludeSiteLevelRating(Boolean includeSiteLevelRating) {
        this.includeSiteLevelRating = includeSiteLevelRating;
    }

    public Boolean getIncludeChildSuppliers() {
        return includeChildSuppliers;
    }

    public void setIncludeChildSuppliers(Boolean includeChildSuppliers) {
        this.includeChildSuppliers = includeChildSuppliers;
    }

    public Date getFromDate() {
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public SUPPLIER_PERFORMANCE_BY_PROCESS_TYPE getProcessType() {
        return processType;
    }

    public void setProcessType(SUPPLIER_PERFORMANCE_BY_PROCESS_TYPE processType) {
        this.processType = processType;
    }

    public Boolean getDebugMode() {
        return debugMode;
    }

    public void setDebugMode(Boolean debugMode) {
        this.debugMode = debugMode;
    }

}
