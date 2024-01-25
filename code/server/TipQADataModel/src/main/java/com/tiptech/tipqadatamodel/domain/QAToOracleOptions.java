// LINT_TAG 6926C11BCBCE87FC69B33282961E4D0CF89F1A6B9508D5468E0556A2076B426A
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

    @JsonProperty("TransactionOwner")
    public Long transactionOwner;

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
                ", sendOnlyCompletedReceiver=" + sendOnlyCompletedReceiver + '\'' +
                ", transactionOwner=" + transactionOwner +
                '}';
    }
}
