// LINT_TAG B1C2549EE329B2A721E7F46ABBB2CBC65CC633681D35F4DA9832D73B395E49CC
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
