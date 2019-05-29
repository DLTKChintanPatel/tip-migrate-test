// LINT_TAG AB1FA8A2AAAFF92B83A6C9BE2147E92770B0BE69B5D30BB019FE56BDBF58F396
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.io.IOException;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.Date;

/**
 *
 * @author mob
 */
public class AgentLogDTO extends BaseDTO {
    
    private long logId;
    private String serviceType;
    private String processType;
    private String agentType;
    private String businessUnit;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date logDate;
    private int logLevel;
    private String logTrace;

    public AgentLogDTO() {
    }

    /* Header and Detail */
    public AgentLogDTO(String serviceType, String processType, String agentType, String businessUnit, int logLevel, String logTrace) {
        this.serviceType = serviceType;
        this.processType = processType;
        this.agentType = agentType;
        this.businessUnit = businessUnit;
        this.logLevel = logLevel;
        this.logTrace = logTrace;
    }

    /* Only Detail */
    public AgentLogDTO(long logId, int logLevel, String logTrace) {
        this.logId = logId;
        this.logLevel = logLevel;
        this.logTrace = logTrace;
    }
    
    public AgentLogDTO(Object[] queryResult) throws SQLException, IOException {
        this.logId = ((BigDecimal)queryResult[0]).longValue();
        this.serviceType = (String)queryResult[1];
        this.processType = (String)queryResult[2];
        this.agentType = (String)queryResult[3];
        this.businessUnit = (String)queryResult[4];
        this.logDate = (Date)queryResult[5];
        this.logLevel = ((BigDecimal)queryResult[6]).intValue();
        this.logTrace = (String)queryResult[7];
    }

    public long getLogId() {
        return logId;
    }

    public void setLogId(long logId) {
        this.logId = logId;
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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Date getLogDate() {
        return logDate;
    }

    public void setLogDate(Date logDate) {
        this.logDate = logDate;
    }

    public int getLogLevel() {
        return logLevel;
    }

    public void setLogLevel(int logLevel) {
        this.logLevel = logLevel;
    }

    public String getLogTrace() {
        return logTrace;
    }

    public void setLogTrace(String logTrace) {
        this.logTrace = logTrace;
    }

    @Override
    public String toString() {
        return "AgentLogDTO{" + "logId=" + logId + ", serviceType=" + serviceType + ", processType=" + processType + ", agentType=" + agentType + ", businessUnit=" + businessUnit + ", logDate=" + logDate + ", logLevel=" + logLevel + ", logTrace=" + logTrace + '}';
    }
    
}
