// LINT_TAG 1F3EFADF51D8A7723D417DB9DB511525D83EE2F6B8085D08264E0452E2E1F065
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GAgentOverwriteSettings;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

public class GetAgentOverwriteSettingsResponseDTO extends BaseRequestDTO {

    private List<GAgentOverwriteSettings> overwriteSettings;
    private String interfaceType;
    private String agentType;

    public GetAgentOverwriteSettingsResponseDTO() {
    }

    public List<GAgentOverwriteSettings> getOverwriteSettings() {
        return overwriteSettings;
    }

    public void setOverwriteSettings(List<GAgentOverwriteSettings> overwriteSettings) {
        this.overwriteSettings = overwriteSettings;
    }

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
