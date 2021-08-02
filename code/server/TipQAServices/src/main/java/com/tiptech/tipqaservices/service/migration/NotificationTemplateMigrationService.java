// LINT_TAG A8C42F2317D00D5DA22D3D55C57BCDCF059847B6E75601888315AFC2632B1D0E
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.NotificationTemplateDAO;
import com.tiptech.tipqadatamodel.domain.GNotificationTemplate;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.UtilService;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@Service(value = "NotificationTemplateMigrationService")
public class NotificationTemplateMigrationService extends BaseMigrationService {
    final String ImportExportKeyForList = "notificationTemplateList";
    final static String recordType = "Notification Template";

    @Autowired
    NotificationTemplateDAO notificationTemplateDAO;

    @Autowired
    UtilService utilService;

    @Autowired
    DateUtils dateUtils;

    private static String getKey(String description, String moduleType) {
        return description + "#" + moduleType;
    }

    public static String getKey(GNotificationTemplate template) {
        return getKey(template.getDescription(), template.getModuleType());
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
        if(!filteredDescriptions.isEmpty()) {
            try {
                List<GNotificationTemplate> templateList = notificationTemplateDAO.getNotificationTemplateList(new ArrayList<>(filteredDescriptions), moduleType, businessUnitList);
                for (GNotificationTemplate template : templateList) {
                    GNotificationTemplate clonedTemplate = new GNotificationTemplate();
                    BeanUtils.copyProperties(template, clonedTemplate); // Since template is a persistent entity, we are cloning the object so that we can remove the content and leave only contentText
                    clonedTemplate.setgNotificationTemplatePk(0);
                    clonedTemplate.setContent("");
                    exportTracker.getNotificationTemplateSet().add(getKey(clonedTemplate.getDescription(), clonedTemplate.getModuleType()));
                    resultantMigrationDTO.getNotificationTemplateList().add(clonedTemplate);
                    filteredDescriptions.remove(clonedTemplate.getDescription());
                    exportTracker.logExportSuccess(recordType, clonedTemplate.getDescription() + ", " + moduleType);
                }
                for (String description : filteredDescriptions) {
                    exportTracker.logExportFailure(recordType, description + ", " + moduleType, null);
                }
            } catch (Exception ex) {
                success = false;
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", filteredDescriptions), ex);
            }
        }
        return success;
    }

    private Map<String, List<GNotificationTemplate>> groupNotificationTemplatesByModuleType(List<GNotificationTemplate> templateList) {
        Map<String, List<GNotificationTemplate>> map = new HashMap<>();
        for (GNotificationTemplate template : templateList) {
            if (!map.containsKey(template.getModuleType())) {
                map.put(template.getModuleType(), new ArrayList<>());
            }
            map.get(template.getModuleType()).add(template);
        }
        return map;
    }

    public void importAllNotificationTemplates(ResultantMigrationDTO resultantMigrationDTO,
                                               ImportTracker importTracker,
                                               List<String> businessUnitList) {
        List<GNotificationTemplate> templateList = resultantMigrationDTO.getNotificationTemplateList();
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && templateList != null
                && !templateList.isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            Map<String, List<GNotificationTemplate>> templateListByGroup = groupNotificationTemplatesByModuleType(templateList);
            for(Map.Entry<String,List<GNotificationTemplate>> entry: templateListByGroup.entrySet()) {
                String moduleType = entry.getKey();
                try {
                    importRecordInBatch(importTracker, entry.getValue(), moduleType, businessUnitList);
                } catch (Exception ex) {
                    importTracker.getMigrationLoggerService()
                            .error("Error occurred while processing notification templates of module type " + moduleType, ex);
                }
            }
        }
    }

    private void importRecordInBatch(ImportTracker importTracker,
                                    List<GNotificationTemplate> templateList,
                                    String moduleType,
                                    List<String> businessUnitList) {
        Date currentDate = dateUtils.getCurrentDBDate();
        List<String> descriptionList = templateList.stream().map(GNotificationTemplate::getDescription).collect(Collectors.toList());

        Map<String, Pair<Long, String>> existingTemplateMapForModule = notificationTemplateDAO
                .getNotificationTemplatePkByDescriptionForModule(descriptionList, moduleType, businessUnitList);
        for(GNotificationTemplate template: templateList) {
            try {
                importSingleRecord(importTracker, template, currentDate, existingTemplateMapForModule);
            } catch (Exception ex) {
                importTracker.logException(recordType, getRecordDetails(template), ex);
            }
        }
    }

    private void importSingleRecord(ImportTracker importTracker,
                                    GNotificationTemplate template,
                                    Date currentDate,
                                    Map<String, Pair<Long, String>> existingTemplateMapForModule) {
        Pair<Long, String> existingTemplatePkAndBusinessUnit = existingTemplateMapForModule
                .getOrDefault(template.getDescription(), new Pair<>(0L, importTracker.getConfiguration().getBusinessUnit()));
        ImportTracker.OPERATION_TYPE operationType = getOperationType(existingTemplatePkAndBusinessUnit.getLeft() != 0, importTracker);
        RecordAndStatus<GNotificationTemplate> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getNotificationTemplateMap(), getKey(template), template);
        if (operationType == null) {
            importTracker.logDuplicate(recordType, getRecordDetails(template));
            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
        } else {
            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                template.setgNotificationTemplatePk(existingTemplatePkAndBusinessUnit.getLeft());
                template.setBusinessUnit(existingTemplatePkAndBusinessUnit.getRight());
            } else {
                template.setgNotificationTemplatePk(0);
                template.setBusinessUnit(importTracker.getConfiguration().getBusinessUnit());
            }
            template.setDateRevised(currentDate);
            template.setRevisedBy(utilService.getCurrentLoginId());
            try {
                notificationTemplateDAO.saveNotificationTemplate(template);
                recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                importTracker.logSaveSuccessful(recordType, getRecordDetails(template), operationType);
            } catch (Exception ex) {
                recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                importTracker.logException(recordType, getRecordDetails(template), operationType, ex);
            }
        }
    }
}
