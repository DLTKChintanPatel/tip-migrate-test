// LINT_TAG 8A8BF7BF3DF4CD3D42239700BA5A6BFD4BB253F5B82ECE617EC2FF1B3F9E1046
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
