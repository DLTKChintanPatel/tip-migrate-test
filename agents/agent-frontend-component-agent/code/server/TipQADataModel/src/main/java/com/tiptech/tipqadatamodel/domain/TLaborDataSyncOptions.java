// LINT_TAG 5B184B0695F5D16DD8CE2E95E4E2C551A309532AAF6BFD58BBB474F6580C96A5
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;

public class TLaborDataSyncOptions {

    @JsonProperty("Username")
    public String username;

    @JsonProperty("Password")
    public String password;

    @JsonProperty("ApiUrl")
    public String apiUrl;

    @JsonProperty("ApiKey")
    public String apiKey;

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

    @JsonProperty("autoCleanupThreshold")
    public Long autoCleanupThreshold;
}
