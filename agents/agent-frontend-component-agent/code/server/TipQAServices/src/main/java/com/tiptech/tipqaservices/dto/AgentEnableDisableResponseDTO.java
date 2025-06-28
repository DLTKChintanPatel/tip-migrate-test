// LINT_TAG 7EF55C2ECA0F037BBA4F2FA83FFAD90A114EC074C2EA4FFE5E6930850D4322BA
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class AgentEnableDisableResponseDTO extends BaseDTO {
    private String enableAgent;

    public String getEnableAgent() {
        return enableAgent;
    }

    public void setEnableAgent(String enableAgent) {
        this.enableAgent = enableAgent;
    }
}
