// LINT_TAG F56F93B181A028769D172B652CEA85B04BBF80F8B406656E5EC23EAA3CF6EB63
package com.tiptech.tipqadatamodel.domain;
import com.fasterxml.jackson.annotation.JsonIgnore;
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

    @JsonProperty("PageContent")
    public String pageContent;
    
    @JsonIgnore
    public String HostProfileName;
     
    @JsonIgnore
    public String TableName;
    
    public TRIWarningOptions() {
    }

    @Override
    public String toString() {
        return "TRIWarningOptions{" + "emailRecipient=" + emailRecipient + ", scheduleInterval=" + scheduleInterval + ", scheduleType=" + scheduleType + ", logFileSize=" + logFileSize + ", adminLoginId=" + adminLoginId + ", errorLoggingName=" + errorLoggingName + '}';
    }

}
