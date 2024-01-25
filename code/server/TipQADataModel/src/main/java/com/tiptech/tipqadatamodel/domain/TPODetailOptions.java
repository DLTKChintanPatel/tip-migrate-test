// LINT_TAG E965E5A14693A6131CCADDDD2A20322C18523C8E6EE7AA5775565B2004E0CDDD
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;

public class TPODetailOptions {

    @JsonProperty("ReprocessRouteCode")
    public Boolean reprocessRouteCode;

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
