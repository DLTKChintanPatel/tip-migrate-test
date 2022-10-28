// LINT_TAG FA7B55E969E4F3FD866F05B31DC2C07F7CBDFD47CBEA7E7F109A65D93DF6FEB1
package com.tiptech.tipqadatamodel.dto;

import java.util.ArrayList;
import java.util.List;

public class InterfaceAgentLogDTO {
    private AgentInfoDTO agentInfo;
    private long logId;
    private List<AgentLogDTO> logs;
    List<InterfaceAgentNotificationDTO> agentNotifications;

    List<ProcessedStgRecordCountDTO> processedStgRecordCountList;

    public InterfaceAgentLogDTO() {
        logs = new ArrayList<>();
    }

    public InterfaceAgentLogDTO(AgentInfoDTO agentInfo, long logId) {
        this.agentInfo = agentInfo;
        this.logId = logId;
        logs = new ArrayList<>();
        agentNotifications = new ArrayList<>();
        processedStgRecordCountList = new ArrayList<>();
    }

    public InterfaceAgentLogDTO(AgentInfoDTO agentInfo, long logId, List<InterfaceAgentNotificationDTO> notifications) {
        this.agentInfo = agentInfo;
        this.logId = logId;
        logs = new ArrayList<>();
        agentNotifications = notifications;
        processedStgRecordCountList = new ArrayList<>();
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

    public List<ProcessedStgRecordCountDTO> getProcessedStgRecordCountList() {
        return processedStgRecordCountList;
    }

    public void setProcessedStgRecordCountList(List<ProcessedStgRecordCountDTO> processedStgRecordCountList) {
        this.processedStgRecordCountList = processedStgRecordCountList;
    }

    public void setAgentNotifications(List<InterfaceAgentNotificationDTO> agentNotifications) {
        this.agentNotifications = agentNotifications;
    }
}
