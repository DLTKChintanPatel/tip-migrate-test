// LINT_TAG 5D1F83849A9EB332DE75AC40BADB1C863BE6C271ECA246C812A68509EE6735D5
package com.tiptech.tipqadatamodel.domain;
import com.fasterxml.jackson.annotation.JsonProperty;

//@JsonIgnoreType
public class TEscalationOptions {
    
    //Public properties only; don't generate getter/setters
    @JsonProperty("SendCC")
    public String sendCC;
    
    @JsonProperty("IncludeAutoAssignee")
    public String includeAutoAssignee;
    
    @JsonProperty("IncludeAutoCCList")
    public String includeAutoCCList;
    
    @JsonProperty("IncludeAntiFool")
    public String includeAntiFool;
    
    @JsonProperty("ScheduleInterval")
    public String scheduleInterval;
    
    @JsonProperty("ScheduleType")
    public String scheduleType;
    
    @JsonProperty("LogFileSize")
    public Long logFileSize;
    
    @JsonProperty("AdminLoginId")
    public String adminLoginId;
    
    @JsonProperty("ErrorLoggingName")
    public String errorLoggingName;
     

    public TEscalationOptions() {
    }

    @Override
    public String toString() {
        return "TEscalationOptions{" + "sendCC=" + sendCC + ", includeAutoAssignee=" + includeAutoAssignee + ", includeAutoCCList=" + includeAutoCCList + ", includeAntiFool=" + includeAntiFool + ", scheduleInterval=" + scheduleInterval + ", scheduleType=" + scheduleType + ", logFileSize=" + logFileSize + ", adminLoginId=" + adminLoginId + ", errorLoggingName=" + errorLoggingName + '}';
    }

}
