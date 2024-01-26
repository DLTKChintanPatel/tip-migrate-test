// LINT_TAG 759B368D1070600682B634E4378EBA8E979BA2D9809120158E4148F5DD531EBD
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
