// LINT_TAG B0B6A6C1384841610107357A4ECDFCB75A930A27505D0060D4E43524E445DBB0
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class AllowedModulesResponseDTO extends BaseDTO {
    private List<String> moduleList;

    public List<String> getModuleList() {
        return moduleList;
    }

    public void setModuleList(List<String> modulesList) {
        this.moduleList = modulesList;
    }
}
