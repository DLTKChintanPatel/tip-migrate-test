// LINT_TAG 9CB1F177E701AF99DA7878C9ABC8300907CFA48A84E96EE86D9BEC7DBDB29103
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.NotificationTemplateDAO;
import com.tiptech.tipqadatamodel.domain.GNotificationTemplate;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.service.UtilService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service(value = "NotificationTemplateMigrationService")
public class NotificationTemplateMigrationService extends BaseMigrationService {
    final String ImportExportKeyForList = "notificationTemplateList";
    final String recordType = "Notification Template";

    @Autowired
    NotificationTemplateDAO notificationTemplateDAO;

    @Autowired
    UtilService utilService;

    @Autowired
    DateUtils dateUtils;

    private String getKey(String description, String moduleType) {
        return description + "#" + moduleType;
    }

    private String getRecordDetails(GNotificationTemplate template) {
        return template.getDescription() + ", " + template.getModuleType();
    }

    private Set<String> filterOutExportedTemplates(ExportTracker exportTracker, Set<String> descriptions, String moduleType) {
        Set<String> filteredSet = new HashSet<>();
        if (descriptions != null) {
            for (String description : descriptions) {
                String key = getKey(description, moduleType);
                if (!exportTracker.getNotificationTemplateSet().contains(key)) {
                    filteredSet.add(description);
                }
            }
        }
        return filteredSet;
    }

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                               Set<String> descriptions, String moduleType, List<String> businessUnitList) {
        Set<String> filteredDescriptions = filterOutExportedTemplates(exportTracker, descriptions, moduleType);
        boolean success = true;
        try {
            List<GNotificationTemplate> templateList = notificationTemplateDAO.getNotificationTemplateList(new ArrayList<>(filteredDescriptions), moduleType, businessUnitList);
            for (GNotificationTemplate template : templateList) {
                exportTracker.getNotificationTemplateSet().add(getKey(template.getDescription(), template.getModuleType()));
                resultantMigrationDTO.getNotificationTemplateList().add(template);
                filteredDescriptions.remove(template.getDescription());
                exportTracker.logExportSuccess(recordType, template.getDescription() + ", " + moduleType);
            }
            for (String description : filteredDescriptions) {
                exportTracker.logExportFailure(recordType, description + ", " + moduleType, null);
            }
        } catch (Exception ex) {
            success = false;
            exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", filteredDescriptions), ex);
        }
        return success;
    }

    public void importAllNotificationTemplates(ResultantMigrationDTO resultantMigrationDTO,
                                               ImportTracker importTracker,
                                               List<String> businessUnitList) {
        List<GNotificationTemplate> templateList = resultantMigrationDTO.getNotificationTemplateList();
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && resultantMigrationDTO.getNotificationTemplateList() != null
                && !resultantMigrationDTO.getNotificationTemplateList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            Date currentDate = dateUtils.getCurrentDBDate();
            for (GNotificationTemplate template : templateList) {
                try {
                    importSingleRecord(importTracker, template, businessUnitList, currentDate);
                } catch (Exception ex) {
                    importTracker.logException(recordType, getRecordDetails(template), ImportTracker.OPERATION_TYPE.PROCESS, ex);
                }
            }
        }
    }

    public GNotificationTemplate importSingleRecord(ImportTracker importTracker,
                                                    GNotificationTemplate template,
                                                    List<String> businessUnitList,
                                                    Date currentDate) {
        GNotificationTemplate existingTemplate = notificationTemplateDAO.getNotificationTemplate(template.getDescription(), template.getModuleType(), businessUnitList);
        ImportTracker.OPERATION_TYPE operationType = getOperationType(existingTemplate != null, importTracker);
        if (operationType == null) {
            importTracker.logDuplicate(recordType, getRecordDetails(template));
        } else {
            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE && existingTemplate != null) {
                template.setgNotificationTemplatePk(existingTemplate.getgNotificationTemplatePk());
            } else {
                template.setgNotificationTemplatePk(0);
            }
            template.setBusinessUnit(importTracker.getConfiguration().getBusinessUnit());
            template.setDateRevised(currentDate);
            template.setRevisedBy(utilService.getCurrentLoginId());
            try {
                notificationTemplateDAO.saveNotificationTemplate(template);
                importTracker.logSaveSuccessful(recordType, template.getDescription(), operationType);
            } catch (Exception ex) {
                importTracker.logException(recordType, getRecordDetails(template), operationType, ex);
                return null;
            }
        }
        return template;
    }
}
