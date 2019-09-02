// LINT_TAG B1D838D9317DC2039844E82D6C993A9EECFA8B1B9AD84618D139A749C6D40F37
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogListResponseDTO;
import java.util.List;

public class AgentLogUpdateResponseDTO extends AgentLogListResponseDTO {
    private List<AgentInfoDTO> agentInfoList;

    public List<AgentInfoDTO> getAgentInfoList() {
        return agentInfoList;
    }

    public void setAgentInfoList(List<AgentInfoDTO> agentInfoList) {
        this.agentInfoList = agentInfoList;
    }
}
