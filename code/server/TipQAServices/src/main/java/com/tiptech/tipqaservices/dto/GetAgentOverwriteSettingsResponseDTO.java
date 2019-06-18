// LINT_TAG D0BB3507A0D546C0C5CC76B49D508D23224FDD40C837BE74779DDC74D175AE6A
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
