// LINT_TAG 86DD5DCCDB75B1EEB3918BA550556EAB5CDC6BBB335F4B28688276DB539C9108
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;

public class ExternalClockSendDataToApiFromCronRequestDTO {
    private boolean fromCronSchedule;
    private AgentInfoDTO agentInfo;
    private long logId;

    public ExternalClockSendDataToApiFromCronRequestDTO(boolean fromCronSchedule, AgentInfoDTO agentInfo, long logId) {
        this.fromCronSchedule = fromCronSchedule;
        this.agentInfo = agentInfo;
        this.logId = logId;
    }

    public boolean isFromCronSchedule() {
        return fromCronSchedule;
    }

    public void setFromCronSchedule(boolean fromCronSchedule) {
        this.fromCronSchedule = fromCronSchedule;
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
}
