// LINT_TAG F3E9D2E03CE21AB950C1061E9603136E99F99AAA5BD91ECF269F9D3A1C936973
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

public class GAgentServiceToServer  extends DomainBase {


    private long agentServersPk;
    private String serviceType;
    private Date lastActiveTime;

    public GAgentServiceToServer() {
    }

    public GAgentServiceToServer(long agentServersPk, String serviceType, Date lastActiveTime) {
        this.agentServersPk = agentServersPk;
        this.serviceType = serviceType;
        this.lastActiveTime = lastActiveTime;
    }

    public long getAgentServersPk() {
        return agentServersPk;
    }

    public void setAgentServersPk(long agentServersPk) {
        this.agentServersPk = agentServersPk;
    }

    public String getServiceType() {
        return serviceType;
    }

    public void setServiceType(String serviceType) {
        this.serviceType = serviceType;
    }

    public Date getLastActiveTime() {
        return lastActiveTime;
    }

    public void setLastActiveTime(Date lastActiveTime) {
        this.lastActiveTime = lastActiveTime;
    }
}


