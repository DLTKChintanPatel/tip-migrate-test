// LINT_TAG D09265F4178EC346E3B1D42A4C0F2522A09866510BF11EEE91CEB64BA2B644A3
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
}
