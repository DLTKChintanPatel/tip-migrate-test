// LINT_TAG BBC1EBDE7A597F1B4E34FAFBDFBB34516CD4EF0E7F8C82418FD465B98735C2F3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

/**
 *
 * @author mob
 */
public class QAToOracleOptions {
    
    //Public properties only; don't generate getter/setters
    
    @JsonProperty("TransactionOption")
    public int transactionOption;
    
    @JsonProperty("HostProfileName")
    public String hostProfileName;
    
    @JsonProperty("CommCode")
    public String commCode;
    
    @JsonProperty("OrganizationID")
    public String organizationID;
    
    @JsonProperty("CombineReceivers")
    public String combineReceivers;
    
    @JsonProperty("OverwriteSettings")
    public List<OverwriteSettings> overwriteSettings;
    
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

    @Override
    public String toString() {
        return "QAToOracleOptions{" + "transactionOption=" + transactionOption + ", hostProfileName=" + hostProfileName + ", commCode=" + commCode + ", organizationID=" + organizationID + ", combineReceivers=" + combineReceivers + ", overwriteSettings=" + overwriteSettings + ", scheduleInterval=" + scheduleInterval + ", scheduleType=" + scheduleType + ", logFileSize=" + logFileSize + ", adminLoginId=" + adminLoginId + ", errorLoggingName=" + errorLoggingName + '}';
    }
    
    
}
