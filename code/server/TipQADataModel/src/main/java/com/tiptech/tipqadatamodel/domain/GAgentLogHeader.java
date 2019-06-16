// LINT_TAG 4A9FC488401A3D1A0B9D60F9187AB23734BC3E9CCDEC49FF739E301EE4991055
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;


/**
 *
 * @author mob
 */
public class GAgentLogHeader extends DomainBase {
    
    private long logId;
    private String serviceType;
    private String processType;
    private String agentType;
    private String businessUnit;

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

    @Override
    public String toString() {
        return "GAgentLogHeader{" + "logId=" + logId + ", serviceType=" + serviceType + ", processType=" + processType + ", agentType=" + agentType + ", businessUnit=" + businessUnit + '}';
    }
    
}
