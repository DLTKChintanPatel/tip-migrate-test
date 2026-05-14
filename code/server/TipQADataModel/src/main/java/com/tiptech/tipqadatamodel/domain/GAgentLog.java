// LINT_TAG 555527E8D1C50126345BFF5BAEB4D3E1E0B1ADE8F128C92439D91DE44A0F94BE
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "G_AGENT_LOG")
public class GAgentLog extends DomainBase {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "LOG_ID")
    private long logId;

    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "LOG_DATE", nullable = false)
    private Date logDate;

    @Column(name = "LOG_LEVEL", nullable = false)
    private int logLevel;

    @Column(name = "LOG_TRACE", nullable = false, length = 255)
    private String logTrace;

    @Column(name = "LOG_ID_FOR_EACH_RUN", nullable = false)
    private long logIdForEachRun;

    @Column(name = "SERVICE_TYPE", nullable = false, length = 20)
    private String serviceType;

    @Column(name = "PROCESS_TYPE", nullable = false, length = 20)
    private String processType;

    @Column(name = "AGENT_TYPE", nullable = false, length = 20)
    private String agentType;

    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;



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
                '}';
    }
}