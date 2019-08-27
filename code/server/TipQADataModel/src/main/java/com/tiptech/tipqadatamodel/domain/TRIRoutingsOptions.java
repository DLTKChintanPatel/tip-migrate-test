// LINT_TAG 51913743CD607C16BE3717C0478BBFADE67E3D07F129215F88BA583ED13B889F
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;

public class TRIRoutingsOptions {

    @JsonProperty("HostProfileName")
    public String hostProfileName;

    @JsonProperty("TableName")
    public String tableName;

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
}
