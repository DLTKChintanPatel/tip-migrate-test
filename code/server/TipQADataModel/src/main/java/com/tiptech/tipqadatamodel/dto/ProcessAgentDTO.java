// LINT_TAG AB1587382A2C2BAA71526570214F7576DBB9EE59F7975282F5D7BB5FBEA886EA
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class ProcessAgentDTO {
    private long logId;
    private AgentInfoDTO agentInfo;
    private List<AgentLogDTO> logs;

    public ProcessAgentDTO() {
    }

    public ProcessAgentDTO(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {
        this.logId = logId;
        this.agentInfo = agentInfo;
        this.logs = logs;
    }

    public long getLogId() {
        return logId;
    }

    public void setLogId(long logId) {
        this.logId = logId;
    }

    public AgentInfoDTO getAgentInfo() {
        return agentInfo;
    }

    public void setAgentInfo(AgentInfoDTO agentInfo) {
        this.agentInfo = agentInfo;
    }

    public List<AgentLogDTO> getLogs() {
        return logs;
    }

    public void setLogs(List<AgentLogDTO> logs) {
        this.logs = logs;
    }

}
