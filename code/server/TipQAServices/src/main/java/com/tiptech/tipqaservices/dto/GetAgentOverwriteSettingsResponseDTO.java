// LINT_TAG 965ED6B0F42447109B04968605EB6181AE4ACDC418A97C4CEBBD1C2473FE47C9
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
