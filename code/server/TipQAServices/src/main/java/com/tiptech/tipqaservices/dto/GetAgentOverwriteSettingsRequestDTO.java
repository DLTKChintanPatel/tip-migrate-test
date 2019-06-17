// LINT_TAG 6D178112178CAE55CC1B65AB72AA2E48E27B25D1A83F74F3953BB52EE41D9E0A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GetAgentOverwriteSettingsRequestDTO extends BaseRequestDTO {

    private String interfaceType;
    private String agentType;

    public String getInterfaceType() {
        return interfaceType;
    }

    public void setInterfaceType(String interfaceType) {
        this.interfaceType = interfaceType;
    }

    public String getAgentType() {
        return agentType;
    }

    public void setAgentType(String agentType) {
        this.agentType = agentType;
    }
}
