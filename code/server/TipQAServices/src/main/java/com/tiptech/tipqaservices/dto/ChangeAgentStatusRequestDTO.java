// LINT_TAG F2580F752E6354A747B19F68A9442E42A533C031E1726F3E9B0C1E81A9082D5
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ChangeAgentStatusRequestDTO extends BaseRequestDTO{
    private long agentStatusPk;
    private String status;
    private String scheduleType;
    private String scheduleInterval;
    private String mrpType;

    public ChangeAgentStatusRequestDTO() {
    }

    public long getAgentStatusPk() {
        return agentStatusPk;
    }

    public void setAgentStatusPk(long agentStatusPk) {
        this.agentStatusPk = agentStatusPk;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getScheduleType() {
        return scheduleType;
    }

    public void setScheduleType(String scheduleType) {
        this.scheduleType = scheduleType;
    }

    public String getScheduleInterval() {
        return scheduleInterval;
    }

    public void setScheduleInterval(String scheduleInterval) {
        this.scheduleInterval = scheduleInterval;
    }

    public String getMrpType() {
        return mrpType;
    }

    public void setMrpType(String mrpType) {
        this.mrpType = mrpType;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result = super.validate();
        if (this.getAgentStatusPk() == 0) {
            String message = "Request expects a value for the following : \nReceived the values :\nAgent Status PK : " + getAgentStatusPk();
            throw new IllegalArgumentException(message);
        }

        return result;
    }
}
