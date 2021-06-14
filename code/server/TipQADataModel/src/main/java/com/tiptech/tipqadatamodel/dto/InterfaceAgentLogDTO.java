// LINT_TAG 25E772817A1055CC4FA0AE1B09622B8846AE41E18878829F0D2864B6F7A661E9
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
