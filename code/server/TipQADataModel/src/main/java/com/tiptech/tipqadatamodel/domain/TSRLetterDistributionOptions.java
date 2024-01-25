// LINT_TAG B42F319AA4F4060C8C6A4ABE04021A5D4901AA9BE54822405476F4B53E5E1B4D
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;

public class TSRLetterDistributionOptions {
    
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

    @JsonProperty("EnableAutomateEmail")
    public String enableAutomateEmail;
}
