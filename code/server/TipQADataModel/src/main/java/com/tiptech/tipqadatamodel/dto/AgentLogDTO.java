// LINT_TAG 4707DFE103F49E716E0FD3A276E29B79B3D4E0EEDD51E8A9B6732166D92AB62B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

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
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date logDate;
    private int logLevel;
    private String logTrace;
    private long logIdForEachRun;
    private String logTraceDetailed;
    private Long groupingId;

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
    public AgentLogDTO(long logIdForEachRun, int logLevel, String logTrace) {
        this.logIdForEachRun = logIdForEachRun;
        this.logLevel = logLevel;
        this.logTrace = (!StringHelper.isNullorEmpty(logTrace) && (logTrace.length() > 255)) ? logTrace.substring(0, 254) : logTrace;
    }
    /* Only Details with LogTraceDetailed */
    public AgentLogDTO(long logIdForEachRun, int logLevel, String logTrace,String logTraceDetailed) {
        this.logIdForEachRun = logIdForEachRun;
        this.logLevel = logLevel;
        this.logTrace = (!StringHelper.isNullorEmpty(logTrace) && (logTrace.length() > 255)) ? logTrace.substring(0, 254) : logTrace;
        this.logTraceDetailed = logTraceDetailed;
    }

    public AgentLogDTO(long logIdForEachRun, int logLevel, String logTrace, Date logDate) {
        this.logIdForEachRun = logIdForEachRun;
        this.logLevel = logLevel;
        this.logTrace = (!StringHelper.isNullorEmpty(logTrace) && (logTrace.length() > 255)) ? logTrace.substring(0, 254) : logTrace;
        this.logDate = logDate;
    }
    // For LogTraceDetailed
    public AgentLogDTO(long logIdForEachRun, int logLevel, String logTrace, Date logDate,String logTraceDetailed) {
        this.logIdForEachRun = logIdForEachRun;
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
        this.logIdForEachRun = (queryResult[8] == null ? 0: ((BigDecimal)queryResult[8]).longValue());
        this.groupingId = (queryResult[9] == null ? null: ((BigDecimal)queryResult[9]).longValue());
    }

    public void setAgentInfo(AgentInfoDTO agentInfo) {
        if (agentInfo != null) {
            this.serviceType = agentInfo.getMrpType();
            this.processType = agentInfo.getInterfaceType();
            this.agentType = agentInfo.getAgentType();
            this.businessUnit = agentInfo.getBusinessUnit();
        }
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

    public long getLogIdForEachRun() {
        return logIdForEachRun;
    }

    public void setLogIdForEachRun(long logIdForEachRun) {
        this.logIdForEachRun = logIdForEachRun;
    }

    public Long getGroupingId() {
        return groupingId;
    }

    public void setGroupingId(Long groupingId) {
        this.groupingId = groupingId;
    }

    @Override
    public String toString() {
        return "AgentLogDTO{" + "logId=" + logId + ", serviceType=" + serviceType + ", processType=" + processType + ", " +
                "agentType=" + agentType + ", businessUnit=" + businessUnit + ", logDate=" + logDate + ", logLevel=" +
                logLevel + ", logTrace=" + logTrace + ", logIdForEachRun=" + logIdForEachRun + ", groupingId=" + groupingId + '}';
    }

}
