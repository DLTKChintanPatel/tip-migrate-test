// LINT_TAG CC9649613B99D8B138E763F80E941A22776156439AE24ACEB4C5F1E6E69AF494
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;

import java.util.Date;

public class ExternalClockSendDataToApiFromCronRequestDTO {
    private boolean fromCronSchedule;
    private AgentInfoDTO agentInfo;
    private long logId;
    private String loginId;
    private Date clockoutTime;

    public ExternalClockSendDataToApiFromCronRequestDTO(boolean fromCronSchedule, AgentInfoDTO agentInfo, long logId, String loginId, Date clockoutTime) {
        this.fromCronSchedule = fromCronSchedule;
        this.agentInfo = agentInfo;
        this.logId = logId;
        this.loginId = loginId;
        this.clockoutTime = clockoutTime;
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

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public Date getClockoutTime() {
        return clockoutTime;
    }

    public void setClockoutTime(Date clockoutTime) {
        this.clockoutTime = clockoutTime;
    }
}
