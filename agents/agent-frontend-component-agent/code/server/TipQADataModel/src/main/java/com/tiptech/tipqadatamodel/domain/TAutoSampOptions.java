// LINT_TAG 6F6AD3ED7CE0B59911B81DE55D488E94D9DD7857713DE37201F0A05AE7669A19
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;

public class TAutoSampOptions {
    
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
