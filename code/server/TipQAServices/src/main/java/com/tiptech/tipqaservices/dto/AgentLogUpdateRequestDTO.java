// LINT_TAG 726413028421B8494A3569563B08DE1C518B7065402124DD1A103BA9604CFE14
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
