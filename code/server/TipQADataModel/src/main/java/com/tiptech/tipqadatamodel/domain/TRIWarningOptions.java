// LINT_TAG C5B9F7C9669E78A024B4F9887A2693896D01E997AD3BED4591A1A5A65F1CFF3A
package com.tiptech.tipqadatamodel.domain;
import com.fasterxml.jackson.annotation.JsonProperty;

//@JsonIgnoreType
public class TRIWarningOptions {
    
    //Public properties only; don't generate getter/setters
    @JsonProperty("EmailRecipient")
    public String emailRecipient;
    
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
     

    public TRIWarningOptions() {
    }

    @Override
    public String toString() {
        return "TRIWarningOptions{" + "emailRecipient=" + emailRecipient + ", scheduleInterval=" + scheduleInterval + ", scheduleType=" + scheduleType + ", logFileSize=" + logFileSize + ", adminLoginId=" + adminLoginId + ", errorLoggingName=" + errorLoggingName + '}';
    }

}
