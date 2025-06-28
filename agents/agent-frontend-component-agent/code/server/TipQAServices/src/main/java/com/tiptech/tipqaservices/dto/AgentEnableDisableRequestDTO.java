// LINT_TAG F01140AA7A0E177FFFE4CA4728143E8719D4D895A6546D01B3516399C8544DD4
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class AgentEnableDisableRequestDTO extends BaseRequestDTO {
    private Long agentOptionsPk;

    public Long getAgentOptionsPk() {
        return agentOptionsPk;
    }

    public void setAgentOptionsPk(Long agentOptionsPk) {
        this.agentOptionsPk = agentOptionsPk;
    }
}
