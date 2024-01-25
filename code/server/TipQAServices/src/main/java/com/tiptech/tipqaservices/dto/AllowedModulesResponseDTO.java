// LINT_TAG C1EA86CC5551B3E1C642CD84AB2CE7B31BD1C2A943443B0CE38870B8F4B11785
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
