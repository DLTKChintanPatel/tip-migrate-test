// LINT_TAG A0E145DF330E042C2C18799E7FFECA55031904F3270DD219B965CE6B3A38D10B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;

/**
 *
 * @author mob
 */
public class GAgentLogDetail extends DomainBase {
    
    private long agentLogDetailId;
    private long logId;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date logDate;
    private int logLevel;
    private String logTrace;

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

    public long getAgentLogDetailId() {
        return agentLogDetailId;
    }

    public void setAgentLogDetailId(long agentLogDetailId) {
        this.agentLogDetailId = agentLogDetailId;
    }

    @Override
    public String toString() {
        return "GAgentLogDetail{" + "logId=" + logId + ", logDate=" + logDate + ", logLevel=" + logLevel + ", logTrace=" + logTrace + '}';
    }
    
}
