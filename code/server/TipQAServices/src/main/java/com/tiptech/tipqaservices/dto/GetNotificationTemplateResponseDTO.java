// LINT_TAG 806A3D3389FE5A947FEF51514053C29599A432FD676BC7F07C2CAECAA925D459
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GNotificationTemplate;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class GetNotificationTemplateResponseDTO extends BaseDTO {
    List<GNotificationTemplate> notificationTemplateList;

    public List<GNotificationTemplate> getNotificationTemplateList() {
        return notificationTemplateList;
    }

    public void setNotificationTemplateList(List<GNotificationTemplate> notificationTemplateList) {
        this.notificationTemplateList = notificationTemplateList;
    }
    
}
