// LINT_TAG 9CDA0C4E6E80248E1A786767E113FA7509FED0DA3B1A8C2B815A4D31EC685213
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.AgentAdministrationDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class AgentsAdministrationResponseDTO extends BaseDTO {
    private List<AgentAdministrationDTO> agentAdministrationInfoList;

    public List<AgentAdministrationDTO> getAgentAdministrationInfoList() {
        return agentAdministrationInfoList;
    }

    public void setAgentAdministrationInfoList(List<AgentAdministrationDTO> agentAdministrationInfoList) {
        this.agentAdministrationInfoList = agentAdministrationInfoList;
    }
}
