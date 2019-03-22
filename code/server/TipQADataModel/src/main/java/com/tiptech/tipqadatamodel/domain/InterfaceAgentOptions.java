// LINT_TAG DCBDFD36727CE18E8B960C03D98BBBEA81582B262A7705C89C42C28C79F47F2E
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
//@JsonIgnoreProperties(ignoreUnknown = true)
//@JsonIgnoreType
public class InterfaceAgentOptions {
    
    //Public properties only; don't generate getter/setters
    
    @JsonProperty("OverwriteSettings")
    public List<OverwriteSettings> overwriteSettings;
    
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

    public InterfaceAgentOptions() {
    }

    @Override
    public String toString() {
        return "InterfaceAgentOptions{" + "overwriteSettings=" + overwriteSettings + ", scheduleInterval=" + scheduleInterval + ", scheduleType=" + scheduleType + ", logFileSize=" + logFileSize + ", adminLoginId=" + adminLoginId + ", errorLoggingName=" + errorLoggingName + '}';
    }

}
