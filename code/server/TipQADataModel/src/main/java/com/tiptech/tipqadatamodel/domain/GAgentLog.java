// LINT_TAG 555527E8D1C50126345BFF5BAEB4D3E1E0B1ADE8F128C92439D91DE44A0F94BE
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class GAgentLog extends DomainBase {

    private long logId;

    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date logDate;

    private int logLevel;

    private String logTrace;

    private long logIdForEachRun;

    private String serviceType;

    private String processType;

    private String agentType;

    private String businessUnit;

    private Long groupingId;



    public long getLogId() {
        return logId;
    }

    public void setLogId(long logId) {
        this.logId = logId;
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
        return "GAgentLog{" +
                "logId=" + logId +
                ", logDate=" + logDate +
                ", logLevel=" + logLevel +
                ", logTrace='" + logTrace + '\'' +
                ", serviceType='" + serviceType + '\'' +
                ", processType='" + processType + '\'' +
                ", agentType='" + agentType + '\'' +
                ", businessUnit='" + businessUnit + '\'' +
                ", logIdForEachRun=" + logIdForEachRun +
                ", groupingId=" + groupingId +
                '}';
    }
}
