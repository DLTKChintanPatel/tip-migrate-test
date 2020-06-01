// LINT_TAG 2273C3199487F39598E8672BA429DF0A99A74F876C897EC7C58AD84F8BC64888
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


