// LINT_TAG 99CA7530EFC614D66B76CE1A32BDB4F71A1587DB841E650C17331494F3FFB451
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GetNotificationTemplateRequestDTO extends BaseRequestDTO {
    public String moduleType;
    public String description;

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
