// LINT_TAG EC9C19667BC8727132D7ECE37D998734F83E138FE69DB8A8CE655EC6A500A799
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
