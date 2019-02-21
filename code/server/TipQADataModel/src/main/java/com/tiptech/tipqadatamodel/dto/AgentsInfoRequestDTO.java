// LINT_TAG C62E90E2CCF7A3CBB4261331FA2B926EA9D166E49F2033F1D3A5FDBF2AFD2347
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
    private String mrpType;
    private String interfaceType;
    private String agentType;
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

    public String getMrpType() {
        return mrpType;
    }

    public void setMrpType(String mrpType) {
        this.mrpType = mrpType;
    }

    public String getInterfaceType() {
        return interfaceType;
    }

    public void setInterfaceType(String interfaceType) {
        this.interfaceType = interfaceType;
    }

    public String getAgentType() {
        return agentType;
    }

    public void setAgentType(String agentType) {
        this.agentType = agentType;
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
