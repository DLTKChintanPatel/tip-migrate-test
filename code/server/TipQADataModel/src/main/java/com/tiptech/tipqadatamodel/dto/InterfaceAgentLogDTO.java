// LINT_TAG 4D514EEDFF13E338D753CB089C9329F453D27CD6093D372A0F882AFCB8055196
package com.tiptech.tipqadatamodel.dto;

import java.util.ArrayList;
import java.util.List;

public class InterfaceAgentLogDTO {
    private AgentInfoDTO agentInfo;
    private long logId;
    private List<AgentLogDTO> logs;

    public InterfaceAgentLogDTO() {
        logs = new ArrayList<>();
    }

    public InterfaceAgentLogDTO(AgentInfoDTO agentInfo, long logId) {
        this.agentInfo = agentInfo;
        this.logId = logId;
        logs = new ArrayList<>();
    }

    public AgentInfoDTO getAgentInfo() {
        return agentInfo;
    }

    public void setAgentInfo(AgentInfoDTO agentInfo) {
        this.agentInfo = agentInfo;
    }

    public long getLogId() {
        return logId;
    }

    public void setLogId(long logId) {
        this.logId = logId;
    }

    public List<AgentLogDTO> getLogs() {
        return logs;
    }

    public void setLogs(List<AgentLogDTO> logs) {
        this.logs = logs;
    }
}
