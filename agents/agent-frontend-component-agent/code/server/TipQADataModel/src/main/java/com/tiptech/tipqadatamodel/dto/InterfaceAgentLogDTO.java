// LINT_TAG BF3379233508243DB0BB77F341B86776989F558C853F92569D8725934071A57F
package com.tiptech.tipqadatamodel.dto;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

public class InterfaceAgentLogDTO {
    private AgentInfoDTO agentInfo;
    private long logId;
    private List<AgentLogDTO> logs;
    List<InterfaceAgentNotificationDTO> agentNotifications;

    List<ProcessedStgRecordCountDTO> processedStgRecordCountList;

    private String manifestOracleViewVersion;
    private String manifestCostpointViewVersion;

    public InterfaceAgentLogDTO() {
        logs = new ArrayList<>();
        processedStgRecordCountList = new ArrayList<>();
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
        agentNotifications = notifications;
        processedStgRecordCountList = new ArrayList<>();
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

    public String getManifestOracleViewVersion() {
        return manifestOracleViewVersion;
    }

    public void setManifestOracleViewVersion(String manifestOracleViewVersion) {
        this.manifestOracleViewVersion = manifestOracleViewVersion;
    }

    public String getManifestCostpointViewVersion() {
        return manifestCostpointViewVersion;
    }

    public void setManifestCostpointViewVersion(String manifestCostpointViewVersion) {
        this.manifestCostpointViewVersion = manifestCostpointViewVersion;
    }
}
