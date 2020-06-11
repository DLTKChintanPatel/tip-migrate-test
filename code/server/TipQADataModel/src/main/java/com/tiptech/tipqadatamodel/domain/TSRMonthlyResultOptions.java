// LINT_TAG 7FF4BA70823BB8BC8B8A0C3EBE330EB392385C5E9AE2EC9E810DA0999715F32A
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;

public class TSRMonthlyResultOptions {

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
    public String MM;

    @JsonProperty("YYYY")
    public String YYYY;
    
    @JsonProperty("RatingType")
    public String ratingType;
    
    @JsonProperty("DateGreater")
    public String dateGreater;
    
    @JsonProperty("DateLess")
    public String dateLess;
    
    @JsonProperty("MonthBtns")
    public String monthBtns;

    @JsonProperty("WhatIf")
    public Boolean whatIf;

    @JsonProperty("SRCategory")
    public String srCategory;
    
    @JsonProperty("SRCategory_Partnbr")
    public String srCategory_Partnbr;
    
    @JsonProperty("SRCategory_CommRef")
    public String srCategory_CommRef;
    
    @JsonProperty("SiteLevelRating")
    public Boolean siteLevelRating;
    
    @JsonProperty("SiteCode")
    public String siteCode;
    
    @JsonProperty("IncludeChildSuppliers")
    public Boolean includeChildSuppliers;
    
    @JsonProperty("ScheduleInterval")
    public String scheduleInterval;
    
    @JsonProperty("ScheduleType")
    public String scheduleType;
 
    @JsonProperty("LogFileSize")
    public int logFileSize;
    
    @JsonProperty("AdminLoginId")
    public String adminLoginId;
    
    @JsonProperty("ErrorLoggingName")
    public String errorLoggingName;
    
    @JsonProperty("NoOfDaysToPurgeLog")
    public Long noOfDaysToPurgeLog;
    
    @JsonProperty("NoOfDaysToPurgeSuccRec")
    public Long noOfDaysToPurgeSuccRec;

    @JsonIgnore
    public String EndMM;

    @JsonIgnore
    public String EndYYYY;

    @JsonProperty("PeriodPerRun")
    public Long periodPerRun;
}
