// LINT_TAG 7785D4B5BA6ABDE4AFAD2AA9493AE9C7916B7BAE698E3D9608A2DAC99009CBC9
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
    public int logFileSize;
    
    @JsonProperty("AdminLoginId")
    public String adminLoginId;
    
    @JsonProperty("ErrorLoggingName")
    public String errorLoggingName;
    
    // Purge successful record older than <Number> days
    @JsonProperty("noOfDays")
    public Integer noOfDays;
    
    // If weekly then the value will be either of {"", "Mon", "Tue", "Wed", "Thur", "Fri", "Sat", "Sun"}
    @JsonProperty("ScheduleDay")
    public String scheduleDay;
    
    // If monthly then the value will between 1 to 28
    @JsonProperty("ScheduleDate")
    public Integer scheduleDate;
    
    // If monthly, weekly or daily then the vlaue will indicate the time for scheduling which is a string of format "HH:mm"
    // eg: 23:31, 14:2 (not 14:02)
    @JsonProperty("ScheduleTime")
    public String scheduleTime;

    public InterfaceAgentOptions() {
    }

    @Override
    public String toString() {
        return "InterfaceAgentOptions{" + "overwriteSettings=" + overwriteSettings + ", scheduleInterval=" + scheduleInterval + ", scheduleType=" + scheduleType + ", logFileSize=" + logFileSize + ", adminLoginId=" + adminLoginId + ", errorLoggingName=" + errorLoggingName + '}';
    }

}
