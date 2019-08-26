// LINT_TAG C2BD81549C14914A1264BAAA7A9F47FC090494DB4F8664F6BB999B29487A99A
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
