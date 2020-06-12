// LINT_TAG 46794F5DFC86B5A08AFB97DB42F961CA8DE12151BA9BFACCEFB2868B398D777D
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


