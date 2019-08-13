// LINT_TAG 9E3CA8CBA7FAFF4E3E5F018C470F47129A574E1C90017F8AF8CC50509CFB12A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GetNotificationTemplateRequestDTO extends BaseRequestDTO {
    public String moduleType;

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }
}
