// LINT_TAG 6451262E777C2B9239E9565249C9A2923025B939860685F23EBA04F6F605E09D
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.util.AgentLog;

import java.util.Date;
import java.util.List;

public class ClassValidationDTO {
    Object object;
    long logId;
    AgentInfoDTO agentInfo;
    AgentLog agentLog;
    Date currentTime;
    List<AgentLogDTO> logs;
    List<String> propertiesToSkip;
    List<String> notNullProperties;
    Long groupingId;

    public ClassValidationDTO(Object object, long logId, AgentInfoDTO agentInfo, Date currentTime,
                              List<AgentLogDTO> logs, List<String> propertiesToSkip, List<String> notNullProperties){
        this.object = object;
        this.logId = logId;
        this.agentInfo = agentInfo;
        this.currentTime = currentTime;
        this.logs = logs;
        this.propertiesToSkip = propertiesToSkip;
        this.notNullProperties = notNullProperties;
    }
    public ClassValidationDTO(Object object, long logId, AgentInfoDTO agentInfo, Date currentTime, List<AgentLogDTO> logs) {
        this.object = object;
        this.logId = logId;
        this.agentInfo = agentInfo;
        this.currentTime = currentTime;
        this.logs = logs;
    }
    public Object getObject() {
        return object;
    }

    public void setObject(Object object) {
        this.object = object;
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

    public AgentLog getAgentLog() {
        return agentLog;
    }

    public void setAgentLog(AgentLog agentLog) {
        this.agentLog = agentLog;
    }

    public Date getCurrentTime() {
        return currentTime;
    }

    public void setCurrentTime(Date currentTime) {
        this.currentTime = currentTime;
    }

    public List<AgentLogDTO> getLogs() {
        return logs;
    }

    public void setLogs(List<AgentLogDTO> logs) {
        this.logs = logs;
    }

    public List<String> getPropertiesToSkip() {
        return propertiesToSkip;
    }

    public void setPropertiesToSkip(List<String> propertiesToSkip) {
        this.propertiesToSkip = propertiesToSkip;
    }

    public List<String> getNotNullProperties() {
        return notNullProperties;
    }

    public void setNotNullProperties(List<String> notNullProperties) {
        this.notNullProperties = notNullProperties;
    }

    public Long getGroupingId() {
        return groupingId;
    }

    public void setGroupingId(Long groupingId) {
        this.groupingId = groupingId;
    }
}
