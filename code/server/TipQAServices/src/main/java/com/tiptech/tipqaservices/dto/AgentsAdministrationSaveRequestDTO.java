// LINT_TAG 4DF682208AF766F0F60D7497E0B729E43D34567EC27CC29637B80817192A7252
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.AgentAdministrationDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class AgentsAdministrationSaveRequestDTO extends BaseRequestDTO {
    private List<AgentAdministrationDTO> agentAdministrationInfoList;

    public List<AgentAdministrationDTO> getAgentAdministrationInfoList() {
        return agentAdministrationInfoList;
    }

    public void setAgentAdministrationInfoList(List<AgentAdministrationDTO> agentAdministrationInfoList) {
        this.agentAdministrationInfoList = agentAdministrationInfoList;
    }
}
