// LINT_TAG C51C912EC77E748B67DCD387E080CDB2BA7903EDB58A304999F17B98738FA20A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.util.EnumTypes.SUPPLIER_PERFORMANCE_BY_MONTH_TYPE;
import com.tiptech.tipqadatamodel.util.EnumTypes.SUPPLIER_PERFORMANCE_BY_PROCESS_TYPE;

/**
 *
 * @author mob
 */
public class SupplierPerformanceRequestDTO extends BaseRequestDTO {

    private Boolean ratingBySupplier;
    private Boolean ratingByPartNumber;
    private Boolean ratingByCommodityCode;
    private String supplier;
    private String partNumber;
    private String commodityCode;
    private String printGroup;
    private SUPPLIER_PERFORMANCE_BY_PROCESS_TYPE processType;
    private String ratingMonth;
    private String ratingYear;
    private String ratingEndMonth;
    /* cron */
    private String ratingEndYear;
    /* cron */
    private SUPPLIER_PERFORMANCE_BY_MONTH_TYPE monthType;
    /* cron */
    private String siteCode;
    /* cron */
    private String srCategorySupplier;
    /* cron */
    private String srCategoryPartNumber;
    /* cron */
    private String srCategoryCommodity;
    /* cron */
    private Boolean debugMode;
    private String businessUnit;
    private String agentType;
    private boolean doNotCalculateRating;
    private long logId;

    public SupplierPerformanceRequestDTO() {
    }

    public SupplierPerformanceRequestDTO(String agentType, String businessUnit, String supplier, String partNumber, String commodityCode, String ratingMonth, String ratingYear, Boolean debugMode, String siteCode) {
        this.agentType = agentType;
        this.businessUnit = businessUnit;
        this.supplier = supplier;
        this.partNumber = partNumber;
        this.commodityCode = commodityCode;
        this.ratingMonth = ratingMonth;
        this.ratingYear = ratingYear;
        this.debugMode = debugMode;
        this.siteCode = siteCode;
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

    public SUPPLIER_PERFORMANCE_BY_PROCESS_TYPE getProcessType() {
        return processType;
    }

    public void setProcessType(SUPPLIER_PERFORMANCE_BY_PROCESS_TYPE processType) {
        this.processType = processType;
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

    public String getRatingEndMonth() {
        return ratingEndMonth;
    }

    public void setRatingEndMonth(String ratingEndMonth) {
        this.ratingEndMonth = ratingEndMonth;
    }

    public String getRatingEndYear() {
        return ratingEndYear;
    }

    public void setRatingEndYear(String ratingEndYear) {
        this.ratingEndYear = ratingEndYear;
    }

    public SUPPLIER_PERFORMANCE_BY_MONTH_TYPE getMonthType() {
        return monthType;
    }

    public void setMonthType(SUPPLIER_PERFORMANCE_BY_MONTH_TYPE monthType) {
        this.monthType = monthType;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getSrCategorySupplier() {
        return srCategorySupplier;
    }

    public void setSrCategorySupplier(String srCategorySupplier) {
        this.srCategorySupplier = srCategorySupplier;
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

    public Boolean getDebugMode() {
        return debugMode;
    }

    public void setDebugMode(Boolean debugMode) {
        this.debugMode = debugMode;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAgentType() {
        return agentType;
    }

    public void setAgentType(String agentType) {
        this.agentType = agentType;
    }

    public boolean isDoNotCalculateRating() {
        return doNotCalculateRating;
    }

    public void setDoNotCalculateRating(boolean doNotCalculateRating) {
        this.doNotCalculateRating = doNotCalculateRating;
    }

    public long getLogId() {
        return logId;
    }

    public void setLogId(long logId) {
        this.logId = logId;
    }

    @Override
    public String toString() {
        return "SupplierPerformanceRequestDTO{" + "supplier=" + supplier + ", partNumber=" + partNumber + ", commodityCode=" + commodityCode + ", ratingMonth=" + ratingMonth + ", ratingYear=" + ratingYear + ", ratingEndMonth=" + ratingEndMonth + ", ratingEndYear=" + ratingEndYear + ", monthType=" + monthType + ", siteCode=" + siteCode + '}';
    }

    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
// rjw 3/27/18 - AgentType is only valid for Crons, not when it's executed interactive via Process Monthly Results        
//        if (this.getBusinessUnit() == null || this.getAgentType() == null) {
        if (this.getBusinessUnit() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nAgent Type : " + getAgentType();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

}
