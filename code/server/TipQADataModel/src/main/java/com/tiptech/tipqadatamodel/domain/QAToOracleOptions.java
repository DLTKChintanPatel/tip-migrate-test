// LINT_TAG 640D9BBEF12DAC50E54C617F780B5068FBB543F71D406E96402D4872F359734F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

/**
 *
 * @author mob
 */
@JsonIgnoreProperties(ignoreUnknown = true)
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
