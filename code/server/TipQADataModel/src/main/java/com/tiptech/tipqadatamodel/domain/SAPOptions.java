// LINT_TAG 3AA5AE30EF33E9046FE959CDF343C46C7AE3168E5A060EC70806A0A68D0889A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

/**
 *
 * @author mob
 */
public class SAPOptions {
    
    //Public properties only; don't generate getter/setters

    @JsonProperty("SAPSystems")
    public List<SAPSystems> sapSystems;

    @JsonProperty("CurrentSystemId")
    public int currentSystemId;

    @JsonProperty("OverwriteSettings")
    public List<OverwriteSettings> overwriteSettings;
    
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

    @JsonProperty("plantCodes")
    public String plantCodes;

    @JsonProperty("vendorOrganizationList")
    public List<VendorOrganizationList> vendorOrganizationLists;

    @JsonProperty("companyCodes")
    public String companyCodes;

    @JsonProperty("purchaseType")
    public String purchaseType;

    @JsonProperty("bomCategoryTypes")
    public String bomCategoryTypes;
}
