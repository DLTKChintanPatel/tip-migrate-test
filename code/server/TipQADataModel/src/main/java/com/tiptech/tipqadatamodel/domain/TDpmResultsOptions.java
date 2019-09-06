// LINT_TAG D4206286516B9C7012527149B882397C9108829CD26251BCAD0582300673EC29
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;

public class TDpmResultsOptions {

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
}
