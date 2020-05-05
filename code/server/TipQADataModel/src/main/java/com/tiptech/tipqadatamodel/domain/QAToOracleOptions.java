// LINT_TAG 513A9DD12E179FAD2445A1D17B4E97833CB38AC0778E94DB88F33B530C9C922A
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

    @JsonProperty("SendOnlyCompletedReceiver")
    public Boolean sendOnlyCompletedReceiver;

    @Override
    public String toString() {
        return "QAToOracleOptions{" +
                "transactionOption=" + transactionOption +
                ", hostProfileName='" + hostProfileName + '\'' +
                ", commCode='" + commCode + '\'' +
                ", organizationID='" + organizationID + '\'' +
                ", combineReceivers='" + combineReceivers + '\'' +
                ", overwriteSettings=" + overwriteSettings +
                ", scheduleInterval='" + scheduleInterval + '\'' +
                ", scheduleType='" + scheduleType + '\'' +
                ", logFileSize=" + logFileSize +
                ", adminLoginId='" + adminLoginId + '\'' +
                ", errorLoggingName='" + errorLoggingName + '\'' +
                ", sendOnlyCompletedReceiver=" + sendOnlyCompletedReceiver +
                '}';
    }
}
