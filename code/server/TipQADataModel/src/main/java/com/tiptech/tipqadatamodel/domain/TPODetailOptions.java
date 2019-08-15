// LINT_TAG FD79E50D25C5CA71EBC85C9293EC9B3B3F08A729CA77027919F00CF6FC11EA53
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
}
