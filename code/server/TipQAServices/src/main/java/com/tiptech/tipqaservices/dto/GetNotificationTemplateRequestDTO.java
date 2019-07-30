// LINT_TAG FC65F7AC589D2F5BE03B480E195439466BD3397FFDBD5368C20C70E325C1FEFF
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
