// LINT_TAG D5C82A522C9C74F586F6C2208696FFDDF4392286343D519002928EF5C09D76AD
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class AgentLogUpdateRequestDTO extends BaseRequestDTO {
    private String serviceType;    //e.g. "ORACLE" for interface or "CRONS" for crons
    private String processType;  //e.g. ORACLETOQA or CRONS
    private String agentType;      //e.g. ItemMaster or SRMNTHRSLT
    private long agentStatusPk;
    private long lastLogId;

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

    public long getAgentStatusPk() {
        return agentStatusPk;
    }

    public void setAgentStatusPk(long agentStatusPk) {
        this.agentStatusPk = agentStatusPk;
    }

    public long getLastLogId() {
        return lastLogId;
    }

    public void setLastLogId(long lastLogId) {
        this.lastLogId = lastLogId;
    }
}
