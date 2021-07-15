// LINT_TAG 8B1C9B23D39CE710D86350496C88331FED11B3FF438037A906AB29FCF8A080B7
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.NotificationTemplateDAO;
import com.tiptech.tipqadatamodel.domain.GNotificationTemplate;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import org.hibernate.Session;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service(value = "NotificationTemplateMigrationService")
public class NotificationTemplateMigrationService {
    final String ImportExportKeyForList = "notificationTemplateList";

    @Autowired
    NotificationTemplateDAO notificationTemplateDAO;

    private String getKey(String description, String moduleType) {
        return description + "#" + moduleType;
    }

    public boolean exportSingleRecord(ResultantMigrationDTO resultantMigrationDTO, ExportTracker resultantExportSet,
                                       String description, String moduleType, List<String> businessUnitList) {
        String key = getKey(description, moduleType);
        boolean success = true;
        if(!resultantExportSet.getNotificationTemplateSet().contains(key)) {
            resultantExportSet.getNotificationTemplateSet().add(key);
            try {
                GNotificationTemplate template = notificationTemplateDAO.getNotificationTemplate(description, moduleType, businessUnitList);
                resultantMigrationDTO.getNotificationTemplateList().add(template);
            } catch (Exception ex) {
                ex.printStackTrace();
                success = false;
            }
        }
        return success;
    }

    public void importAllNotificationTemplates(Session session, ResultantMigrationDTO resultantMigrationDTO, ImportTracker importTracker) {
        List<GNotificationTemplate> templateList = resultantMigrationDTO.getNotificationTemplateList();
        if(!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && resultantMigrationDTO.getNotificationTemplateList() != null
                && !resultantMigrationDTO.getNotificationTemplateList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            for(GNotificationTemplate template: templateList) {
                importSingleRecord(session, template);
            }
        }
    }

    public GNotificationTemplate importSingleRecord(Session session, GNotificationTemplate template) {
        // check if record exits in database
        // if does not exist, insert
        // else based on parameter either update or skip
        // use session to handle transaction if needed
        // Before insert make sure to make pk as zero
        // for CLOB/nvarchar(max), use proper function to insert/update, like in template, a not-db field contentText has the original content
        return template;
    }
}
