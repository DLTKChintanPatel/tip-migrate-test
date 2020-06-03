// LINT_TAG A8E6EE9AAD7D3A5043F6D10E8435ED3BF558040788BB67C468124EADAB408BF8
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GetAgentOverwriteSettingsRequestDTO extends BaseRequestDTO {

    private String interfaceType;
    private String agentType;
    private String mrpType;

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

    public String getMrpType() {
        return mrpType;
    }

    public void setMrpType(String mrpType) {
        this.mrpType = mrpType;
    }
}
