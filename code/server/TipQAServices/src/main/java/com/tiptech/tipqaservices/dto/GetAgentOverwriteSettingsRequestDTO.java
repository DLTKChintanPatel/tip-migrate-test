// LINT_TAG C35E3C120C7AE2217F5F2C22B5D07B398010B5561968FA4B610384F53855FA55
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
