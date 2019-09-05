// LINT_TAG CBEF93C7EAF25E863E21F023A1DFF4F9A1A7094E09E300D06DC04F44EFD4E4E6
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
