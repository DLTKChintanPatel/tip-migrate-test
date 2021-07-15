// LINT_TAG 4E10571147FEB65814A7B062F139EE640E239F078CB8AAECB00D80CF49FD560E
package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.GNotificationTemplate;

import java.util.ArrayList;
import java.util.List;

public class ResultantMigrationDTO {
    private List<GNotificationTemplate> notificationTemplateList = new ArrayList<>();

    public List<GNotificationTemplate> getNotificationTemplateList() {
        return notificationTemplateList;
    }

    public void setNotificationTemplateList(List<GNotificationTemplate> notificationTemplateList) {
        this.notificationTemplateList = notificationTemplateList;
    }
}
