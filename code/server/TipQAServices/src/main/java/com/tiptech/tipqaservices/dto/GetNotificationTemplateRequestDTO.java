// LINT_TAG FACFB2D33D5D93A771424B78AD72C8AEAC77F329EEB9CB892E1770B730F097B4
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
