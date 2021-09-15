// LINT_TAG F1CA6A35201A84F20B53899B2F1530B43479354AF0EEE42F85914E64D1FA651F
package com.tiptech.tipqadatamodel.dto;

import java.util.ArrayList;
import java.util.List;

public class InterfaceAgentLogDTO {
    private AgentInfoDTO agentInfo;
    private long logId;
    private List<AgentLogDTO> logs;
    List<InterfaceAgentNotificationDTO> agentNotifications;

    public InterfaceAgentLogDTO() {
        logs = new ArrayList<>();
    }

    public InterfaceAgentLogDTO(AgentInfoDTO agentInfo, long logId) {
        this.agentInfo = agentInfo;
        this.logId = logId;
        logs = new ArrayList<>();
        agentNotifications = new ArrayList<>();
    }

    public InterfaceAgentLogDTO(AgentInfoDTO agentInfo, long logId, List<InterfaceAgentNotificationDTO> notifications) {
        this.agentInfo = agentInfo;
        this.logId = logId;
        logs = new ArrayList<>();
        agentNotifications = notifications;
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

    public List<InterfaceAgentNotificationDTO> getAgentNotifications() {
        return agentNotifications;
    }

    public void setAgentNotifications(List<InterfaceAgentNotificationDTO> agentNotifications) {
        this.agentNotifications = agentNotifications;
    }
}
