// LINT_TAG 3BD62451FE3CB63F31C8611F80D0D0D9DC37FD5086C1F7C579E62421250F1600
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class UpdateAgentStatusViewResponseDTO extends BaseDTO{
    private AgentInfoDTO agentInfo;

    public AgentInfoDTO getAgentInfo() {
        return agentInfo;
    }

    public void setAgentInfo(AgentInfoDTO agentInfo) {
        this.agentInfo = agentInfo;
    }
}
