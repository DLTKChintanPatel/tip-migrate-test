// LINT_TAG 218742D308F5DAAC895BE01D604A234AE2435F669331A35F0696AB654BBC7AFE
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

    @JsonProperty("CurrentSystem")
    public String currentSystem;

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
    
}
