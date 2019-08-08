// LINT_TAG 2C5B26589D19910945DF40F21FA71D0F09F68410090823625AFB9EF7A3A631E7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

/**
 *
 * @author mob
 */
public class AgentsInfoRequestDTO extends BaseDTO {
    
    private String agentServer;
    private String businessUnit;
    private String serviceType;    //e.g. "ORACLE" for interface or "CRONS" for crons
    private String processType;  //e.g. ORACLETOQA or CRONS
    private String agentType;      //e.g. ItemMaster or SRMNTHRSLT
    private String interfaceType;
    private Boolean agentActive;
    private String adminLoginId;
    private String scheduleType;
    private String scheduleInterval;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date scheduleDate;
    private Integer logFileSize;
    private String errorLoggingName;
    private Integer noOfDaysToPurgeStaging;
    private Integer noOfDaysToPurgeLog;
    
            
    public String getAgentServer() {
        return agentServer;
    }

    public void setAgentServer(String agentServer) {
        this.agentServer = agentServer;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getServiceType() {
        return serviceType;
    }

    public void setServiceType(String serviceType) {
        this.serviceType = serviceType;
    }

    public String getProcessType() {
        return processType;
    }

    public void setProcessType(String processType) {
        this.processType = processType;
    }

    public String getAgentType() {
        return agentType;
    }

    public void setAgentType(String agentType) {
        this.agentType = agentType;
    }

    public String getInterfaceType() {
        return interfaceType;
    }

    public void setInterfaceType(String interfaceType) {
        this.interfaceType = interfaceType;
    }

    public Boolean getAgentActive() {
        return agentActive;
    }

    public void setAgentActive(Boolean agentActive) {
        this.agentActive = agentActive;
    }

    public String getAdminLoginId() {
        return adminLoginId;
    }

    public void setAdminLoginId(String adminLoginId) {
        this.adminLoginId = adminLoginId;
    }

    public String getScheduleType() {
        return scheduleType;
    }

    public void setScheduleType(String scheduleType) {
        this.scheduleType = scheduleType;
    }

    public String getScheduleInterval() {
        return scheduleInterval;
    }

    public void setScheduleInterval(String scheduleInterval) {
        this.scheduleInterval = scheduleInterval;
    }

    public Date getScheduleDate() {
        return scheduleDate;
    }

    public void setScheduleDate(Date scheduleDate) {
        this.scheduleDate = scheduleDate;
    }

    public Integer getLogFileSize() {
        return logFileSize;
    }

    public void setLogFileSize(Integer logFileSize) {
        this.logFileSize = logFileSize;
    }

    public String getErrorLoggingName() {
        return errorLoggingName;
    }

    public void setErrorLoggingName(String errorLoggingName) {
        this.errorLoggingName = errorLoggingName;
    }

    public Integer getNoOfDaysToPurgeStaging() {
        return noOfDaysToPurgeStaging;
    }

    public void setNoOfDaysToPurgeStaging(Integer noOfDaysToPurgeStaging) {
        this.noOfDaysToPurgeStaging = noOfDaysToPurgeStaging;
    }

    public Integer getNoOfDaysToPurgeLog() {
        return noOfDaysToPurgeLog;
    }

    public void setNoOfDaysToPurgeLog(Integer noOfDaysToPurgeLog) {
        this.noOfDaysToPurgeLog = noOfDaysToPurgeLog;
    }
    
}
