// LINT_TAG 675750087AF0E0F7D099443193D79E3E42267A95CB5B771A05EAB048CAFED2F4
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GAgentOverwriteSettings;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

public class GetAgentOverwriteSettingsResponseDTO extends BaseRequestDTO {

    private List<GAgentOverwriteSettings> overwriteSettings;
    private String interfaceType;
    private String agentType;
    private String mrpType;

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

    public String getMrpType() {
        return mrpType;
    }

    public void setMrpType(String mrpType) {
        this.mrpType = mrpType;
    }
}
