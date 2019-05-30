// LINT_TAG A4B92D6D90B731DEC275DCF8ECA1904196E5579AD95F42C99AC6CF0460379393
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class UpdateAgentStatusViewRequestDTO extends BaseRequestDTO{
    private long agentStatusPk;
    private String interfaceOptions;
    private String agentOptions;
    private boolean updateSchedule;
    private boolean updateOptions;

    public long getAgentStatusPk() {
        return agentStatusPk;
    }

    public void setAgentStatusPk(long agentStatusPk) {
        this.agentStatusPk = agentStatusPk;
    }

    public String getInterfaceOptions() {
        return interfaceOptions;
    }

    public void setInterfaceOptions(String interfaceOptions) {
        this.interfaceOptions = interfaceOptions;
    }

    public String getAgentOptions() {
        return agentOptions;
    }

    public void setAgentOptions(String agentOptions) {
        this.agentOptions = agentOptions;
    }

    public boolean isUpdateSchedule() {
        return updateSchedule;
    }

    public void setUpdateSchedule(boolean updateSchedule) {
        this.updateSchedule = updateSchedule;
    }

    public boolean isUpdateOptions() {
        return updateOptions;
    }

    public void setUpdateOptions(boolean updateOptions) {
        this.updateOptions = updateOptions;
    }
}
