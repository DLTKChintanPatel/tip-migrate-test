// LINT_TAG F547795EBDF2410B8CFF6B3C382BD67DAB4FB79BBAEEA11AF5E510A5B7F551EE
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
import com.tiptech.tipqadatamodel.util.StringHelper;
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
    private long agentLogDetailId;
    private String logTraceDetailed;

    public String getLogTraceDetailed() {
        return logTraceDetailed;
    }

    public void setLogTraceDetailed(String logTraceDetailed) {
        this.logTraceDetailed = logTraceDetailed;
    }

    public AgentLogDTO() {
    }
    
    /* For Adding Detailed Message with Header*/
    
    public AgentLogDTO(String serviceType, String processType, String agentType, String businessUnit, int logLevel, String logTrace,String logTraceDetailed) {
        this.serviceType = serviceType;
        this.processType = processType;
        this.agentType = agentType;
        this.businessUnit = businessUnit;
        this.logLevel = logLevel;
        this.logTrace = (!StringHelper.isNullorEmpty(logTrace) && (logTrace.length() > 255)) ? logTrace.substring(0, 254) : logTrace;
        this.logTraceDetailed = logTraceDetailed;
    }
    
    /* Header and Detail */
    public AgentLogDTO(String serviceType, String processType, String agentType, String businessUnit, int logLevel, String logTrace) {
        this.serviceType = serviceType;
        this.processType = processType;
        this.agentType = agentType;
        this.businessUnit = businessUnit;
        this.logLevel = logLevel;
        this.logTrace = (!StringHelper.isNullorEmpty(logTrace) && (logTrace.length() > 255)) ? logTrace.substring(0, 254) : logTrace;
    }

    /* Only Detail */
    public AgentLogDTO(long logId, int logLevel, String logTrace) {
        this.logId = logId;
        this.logLevel = logLevel;
        this.logTrace = (!StringHelper.isNullorEmpty(logTrace) && (logTrace.length() > 255)) ? logTrace.substring(0, 254) : logTrace;
    }
    /* Only Details with LogTraceDetailed */
    public AgentLogDTO(long logId, int logLevel, String logTrace,String logTraceDetailed) {
        this.logId = logId;
        this.logLevel = logLevel;
        this.logTrace = (!StringHelper.isNullorEmpty(logTrace) && (logTrace.length() > 255)) ? logTrace.substring(0, 254) : logTrace;
        this.logTraceDetailed = logTraceDetailed;
    }
    
    public AgentLogDTO(long logId, int logLevel, String logTrace, Date logDate) {
        this.logId = logId;
        this.logLevel = logLevel;
        this.logTrace = (!StringHelper.isNullorEmpty(logTrace) && (logTrace.length() > 255)) ? logTrace.substring(0, 254) : logTrace;
        this.logDate = logDate;
    }
    // For LogTraceDetailed
    public AgentLogDTO(long logId, int logLevel, String logTrace, Date logDate,String logTraceDetailed) {
        this.logId = logId;
        this.logLevel = logLevel;
        this.logTrace = (!StringHelper.isNullorEmpty(logTrace) && (logTrace.length() > 255)) ? logTrace.substring(0, 254) : logTrace;
        this.logDate = logDate;
        this.logTraceDetailed = logTraceDetailed;
    }
    
    public AgentLogDTO(Object[] queryResult) throws SQLException, IOException {
        this.logId = ((BigDecimal)queryResult[0]).longValue();
        this.serviceType = (String)queryResult[1];
        this.processType = (String)queryResult[2];
        this.agentType = (String)queryResult[3];
        this.businessUnit = (String)queryResult[4];
        this.logDate = (Date)queryResult[5];
        this.logLevel = ((BigDecimal)queryResult[6]).intValue();
        String lTrace = (String)queryResult[7];
        this.logTrace = (!StringHelper.isNullorEmpty(lTrace) && (lTrace.length() > 255)) ? lTrace.substring(0, 254) : lTrace;
        this.agentLogDetailId = (queryResult[8] == null ? 0: ((BigDecimal)queryResult[8]).longValue());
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

    public long getAgentLogDetailId() {
        return agentLogDetailId;
    }

    public void setAgentLogDetailId(long agentLogDetailId) {
        this.agentLogDetailId = agentLogDetailId;
    }
   
    @Override
    public String toString() {
        return "AgentLogDTO{" + "logId=" + logId + ", serviceType=" + serviceType + ", processType=" + processType + ", agentType=" + agentType + ", businessUnit=" + businessUnit + ", logDate=" + logDate + ", logLevel=" + logLevel + ", logTrace=" + logTrace + '}';
    }
    
}
