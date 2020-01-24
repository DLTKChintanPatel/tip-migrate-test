// LINT_TAG 4B22594AA7B9B0E6E9F7B66F18113526AACF62EB16B8463552D387BAA50FC35D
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
 * @author mwi
 */
public class HostToQAOptions {
    //Public properties only; don't generate getter/setters
    
    @JsonProperty("CreateMatchingOperation")
    public Boolean createMatchingOperation;
    
    @JsonProperty("ActivateWorkOrderSNAssign")
    public Boolean activateWorkOrderSNAssign;
    
    @JsonProperty("NoOfDaysToPurge")
    public int noOfDaysToPurge;
    
    @JsonProperty("ActivateWOPickList")
    public Boolean activateWOPickList;
    
    @JsonProperty("ActivateWOBOM")
    public Boolean activateWOBOM;
    
    @JsonProperty("ActivateWORouting")
    public Boolean activateWORouting;
    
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
    
//    @JsonProperty("ActivateWoRouteEmail")
//    public String activateWoRouteEmail;
//    
//    @JsonProperty("EmailTemplateWoRoute")
//    public String emailTemplateWoRoute;
    
}
