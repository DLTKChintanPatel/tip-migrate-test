// LINT_TAG CB1919503BB86A5C25B518BFCCFBAC638806092D27871C97E5617DD87DFD2E49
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
public class SupplierMonthlyResultOptions {

    //Sample data for testing   
    //{"TSRMnthRsltOptions.Data":{"CalcTypeSet":"[ctVendor]","SupplierNum":"MBUVENDOR","PartNum":"11111","CommCode":"","PrintGrp":"","MM":"01","YYYY":"2015","EndMM":"02","EndYYYY":"2015",
    //"RatingType":"ALL","DateGreater":"1899-12-30","DateLess":"1899-12-30","MonthBtns":"trbRange","WhatIf":false,"SRCategory":"","SRCategory_Partnbr":"DEFAULT","SRCategory_CommRef":"DEFAULT",
    //"SiteLevelRating":false,"SiteCode":"","IncludeChildSuppliers":false,"ScheduleInterval":"","ScheduleType":"","LogFileSize":1,"AdminLoginId":"mob","ErrorLoggingName":"Warnings"}}

    @JsonProperty("TSRMnthRsltOptions.Data")
    public SupplierMonthlyResultConfig supplierMonthlyResultConfig;
    

    public SupplierMonthlyResultOptions() {
    }
    
    
}
