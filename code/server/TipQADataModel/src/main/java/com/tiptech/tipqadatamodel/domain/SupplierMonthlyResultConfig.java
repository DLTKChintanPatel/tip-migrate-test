/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;

/**
 *
 * @author mob
 */
public class SupplierMonthlyResultConfig {

    //Sample data for testing   
    //{"TSRMnthRsltOptions.Data":{"CalcTypeSet":"[ctVendor]","SupplierNum":"MBUVENDOR","PartNum":"11111","CommCode":"","PrintGrp":"","MM":"01","YYYY":"2015","EndMM":"02","EndYYYY":"2015",
    //"RatingType":"ALL","DateGreater":"1899-12-30","DateLess":"1899-12-30","MonthBtns":"trbRange","WhatIf":false,"SRCategory":"","SRCategory_Partnbr":"DEFAULT","SRCategory_CommRef":"DEFAULT",
    //"SiteLevelRating":false,"SiteCode":"","IncludeChildSuppliers":false,"ScheduleInterval":"","ScheduleType":"","LogFileSize":1,"AdminLoginId":"mob","ErrorLoggingName":"Warnings"}}

    //Public properties only; don't generate getter/setters
    
    @JsonProperty("CalcTypeSet")
    public String calcTypeSet;

    @JsonProperty("SupplierNum")
    public String supplierNum;

    @JsonProperty("PartNum")
    public String partNum;
    
    @JsonProperty("CommCode")
    public String commCode;
    
    @JsonProperty("PrintGrp")
    public String printGrp;
    
    @JsonProperty("MM")
    public String mm;
    
    @JsonProperty("YYYY")
    public String yyyy;
    
    @JsonProperty("EndMM")
    public String endMM;
    
    @JsonProperty("EndYYYY")
    public String endYYYY;
    
    @JsonProperty("MonthBtns")
    public String monthBtns;
    
    @JsonProperty("SRCategory")
    public String srCategory;
    
    @JsonProperty("SRCategory_Partnbr")
    public String srCategory_partNumber;
    
    @JsonProperty("SRCategory_CommRef")
    public String srCategory_commRef;
    
    @JsonProperty("SiteCode")
    public String siteCode;
    
    @JsonProperty("ScheduleInterval")
    public String scheduleInterval;
    
    @JsonProperty("ScheduleType")
    public String scheduleType;
    
    @JsonProperty("LogFileSize")
    public String logFileSize;
    
    @JsonProperty("AdminLoginId")
    public String adminLoginId;
    
    @JsonProperty("ErrorLoggingName")
    public String errorLoggingName;

    
    /* Not being used; added just to satisfy the mapper */
    @JsonProperty("RatingType")
    public String ratingType;

    @JsonProperty("DateGreater")
    public String dateGreater;

    @JsonProperty("DateLess")
    public String dateLess;

    @JsonProperty("WhatIf")
    public String whatIf;

    @JsonProperty("SiteLevelRating")
    public String siteLevelRating;

    @JsonProperty("IncludeChildSuppliers")
    public String includeChildSuppliers;

    
    public SupplierMonthlyResultConfig() {
    }

    
}
