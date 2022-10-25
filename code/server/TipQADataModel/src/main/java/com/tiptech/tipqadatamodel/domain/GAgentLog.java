// LINT_TAG 3DBE1B1D0000966168F5DB420FC597A39C3D320E7078B52029621B7CA0896869
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class GAgentLog extends DomainBase {

    private long GAgentLogId;

    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date logDate;

    private int logLevel;

    private String logTrace;

    private String serviceType;

    private String processType;

    private String agentType;

    private String businessUnit;

    public long getGAgentLogId() {
        return GAgentLogId;
    }

    public void setGAgentLogId(long GAgentLogId) {
        this.GAgentLogId = GAgentLogId;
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

    @Override
    public String toString() {
        return "GAgentLog{" +
                "gAgentLogPk=" + GAgentLogId +
                ", logDate=" + logDate +
                ", logLevel=" + logLevel +
                ", logTrace='" + logTrace + '\'' +
                ", serviceType='" + serviceType + '\'' +
                ", processType='" + processType + '\'' +
                ", agentType='" + agentType + '\'' +
                ", businessUnit='" + businessUnit + '\'' +
                '}';
    }
}
