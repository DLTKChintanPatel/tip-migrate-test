// LINT_TAG 935F3744EB504347B6458EED4EDF39412B60C3E72498AED7CD0E815992620F79
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GTaskPlanTemplateDAO;
import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateLower;
import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.MemoService;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "GTaskPlanTemplateMigrationService")
public class GTaskPlanTemplateMigrationService extends BaseMigrationService {
    final String recordType = "Task Plan Template";
    final String ImportExportKeyForList = "gTaskPlanTemplates";

    @Autowired
    private GTaskPlanTemplateDAO gTaskPlanTemplateDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private MemoService memoService;

    @Autowired
    GTaskCodeMigrationService gTaskCodeMigrationService;

    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> templateNames, String moduleType, List<String> businessUnitList) {
        boolean success = true;
        Set<String> filteredTemplateNames = templateNames.stream().filter(template -> !exportTracker.getDmTaskPlanTemplateSet().contains(template)).collect(Collectors.toSet());
        if (!filteredTemplateNames.isEmpty()) {
            try {
                List<GTaskPlanTemplateUpper> gTaskPlanTemplateUpperList = gTaskPlanTemplateDAO.getGTaskPlanTemplateUpperList(new ArrayList<>(filteredTemplateNames), businessUnitList);
                List<Long> ulsnList = gTaskPlanTemplateUpperList.stream().map(GTaskPlanTemplateUpper::getTemplateULSN).collect(Collectors.toList());
                List<GTaskPlanTemplateLower> gTaskPlanTemplateLowerList = gTaskPlanTemplateDAO.getGTaskPlanTemplateLowerListByUlsn(ulsnList, businessUnitList);
                exportTaskCodes(resultantMigrationDTO, exportTracker, moduleType, gTaskPlanTemplateLowerList, businessUnitList);
                exportTracker.getDmTaskPlanTemplateSet().addAll(filteredTemplateNames);

                for (GTaskPlanTemplateUpper gTaskPlanTemplateUpper : gTaskPlanTemplateUpperList) {
                    // Filter and set templateLower list
                    List<GTaskPlanTemplateLower> lowerList = gTaskPlanTemplateLowerList.stream().filter(lower -> lower.getTemplateULSN() == gTaskPlanTemplateUpper.getTemplateULSN()).collect(Collectors.toList());
                    for (GTaskPlanTemplateLower lower : lowerList) {
                        lower.setStringTaskPlanMtsn(memoService.getMemoTextHtml(lower.getTaskPlanMtsn(), "G", "A", lower.getBusinessUnit()));
                        attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, lower.getAttachGrpTaskPlan(), "G", lower.getBusinessUnit());
                    }
                    gTaskPlanTemplateUpper.setGtaskPlanTemplateLower(lowerList);

                    resultantMigrationDTO.getgTaskPlanTemplateUpperList().add(gTaskPlanTemplateUpper);
                    filteredTemplateNames.remove(gTaskPlanTemplateUpper.getTemplateName());
                    exportTracker.logExportSuccess(recordType, gTaskPlanTemplateUpper.getTemplateName() + ", " + moduleType);
                }
                for (String templateName : filteredTemplateNames) {
                    exportTracker.logExportFailure(recordType, templateName + ", " + moduleType, null);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", filteredTemplateNames), ex);
                success = false;
            }
        }
        return success;
    }

    private void exportTaskCodes(ResultantMigrationDTO resultantMigrationDTO,
                                 ExportTracker exportTracker,
                                 String moduleType,
                                 List<GTaskPlanTemplateLower> lowerList,
                                 List<String> businessUnitList) {
        Set<String> taskCodes = lowerList.stream().map(GTaskPlanTemplateLower::getTaskCode).collect(Collectors.toSet());
        gTaskCodeMigrationService.exportBatch(resultantMigrationDTO, exportTracker, moduleType, taskCodes, businessUnitList);
    }

    private Map<String, GTaskPlanTemplateUpper> getExistingTaskPlanTemplateUpperMap(List<GTaskPlanTemplateUpper> taskPlanTemplateUpperList, List<String> businessUnitList) {
        List<String> templateNames = taskPlanTemplateUpperList.stream().map(GTaskPlanTemplateUpper::getTemplateName).collect(Collectors.toList());
        List<GTaskPlanTemplateUpper> existingList = gTaskPlanTemplateDAO.getGTaskPlanTemplateUpperList(templateNames, businessUnitList);
        Map<String, GTaskPlanTemplateUpper> existingTaskPlanTempUpperMap = new HashMap<>();
        if (!isNull(existingList)) {
            existingTaskPlanTempUpperMap = ListUtils.listToMap(existingList, GTaskPlanTemplateUpper::getTemplateName);
        }
        return existingTaskPlanTempUpperMap;
    }

    private void saveOrUpdateTaskPlanTemplate(ImportTracker importTracker, ImportTracker.OPERATION_TYPE operationType, GTaskPlanTemplateUpper upper,
                                              Map<String, GTaskPlanTemplateUpper> existingTaskPlanTempUpperMap, Date currentDate) {

        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            GTaskPlanTemplateUpper previousRecord = existingTaskPlanTempUpperMap.get(upper.getTemplateName());
            // Delete Lower data if overwriting
            gTaskPlanTemplateDAO.deleteLowerTemplateDataByULSN(previousRecord.getTemplateULSN(), previousRecord.getBusinessUnit());
            upper.setTemplateULSN(previousRecord.getTemplateULSN());
            upper.setBusinessUnit(previousRecord.getBusinessUnit());
        } else {
            upper.setTemplateULSN(0);
            upper.setBusinessUnit(userInfo.getBusinessUnit());
        }

        upper.setDateModified(currentDate);
        upper.setWhoModified(userInfo.getLoginId());

        for (GTaskPlanTemplateLower lower : upper.getGtaskPlanTemplateLower()) {
            String srcBusinessUnit = lower.getBusinessUnit();
            lower.setTemplateLLSN(0);
            lower.setTemplateULSN(upper.getTemplateULSN());
            lower.setWhoModified(userInfo.getLoginId());
            lower.setDateModified(currentDate);
            lower.setBusinessUnit(upper.getBusinessUnit());
            try {
                lower.setTaskPlanMtsn(memoService.saveMemoHtml(
                        "G",
                        lower.getBusinessUnit(),
                        lower.getStringTaskPlanMtsn(),
                        lower.getTaskPlanMtsn()));
            } catch (Exception ex) {
                ex.printStackTrace();
            }
            lower.setAttachGrpTaskPlan(attachmentMigrationService.importAttachmentGrp(importTracker, lower.getAttachGrpTaskPlan(), "G", srcBusinessUnit, lower.getBusinessUnit()));
        }
        gTaskPlanTemplateDAO.saveOrUpdateGTaskPlanTemplate(upper);
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getgTaskPlanTemplateUpperList())
                && !resultantMigrationDTO.getgTaskPlanTemplateUpperList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            Date currentDate = dateUtils.getCurrentDBDate();
            Map<String, GTaskPlanTemplateUpper> existingTaskPlanTempUpperMap = getExistingTaskPlanTemplateUpperMap(resultantMigrationDTO.getgTaskPlanTemplateUpperList(), businessUnitList);

            // Import Child Entity
            gTaskCodeMigrationService.importBatch(importTracker, resultantMigrationDTO, businessUnitList);

            for (GTaskPlanTemplateUpper upper : resultantMigrationDTO.getgTaskPlanTemplateUpperList()) {
                ImportTracker.OPERATION_TYPE operationType = getOperationType(existingTaskPlanTempUpperMap.get(upper.getTemplateName()) != null, importTracker);
                RecordAndStatus<GTaskPlanTemplateUpper> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getgTaskPlanTempMap(), upper.getTemplateName(), upper);
                if (!isNull(operationType)) {
                    try {
                        saveOrUpdateTaskPlanTemplate(importTracker, operationType, upper, existingTaskPlanTempUpperMap, currentDate);
                        importTracker.logSaveSuccessful(recordType, upper.getTemplateName(), operationType);
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    } catch (Exception ex) {
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        importTracker.logException(recordType, upper.getTemplateName(), operationType, ex);
                    }
                } else {
                    importTracker.logDuplicate(recordType, upper.getTemplateName());
                    recordAndStatus.setRecord(existingTaskPlanTempUpperMap.get(upper.getTemplateName()));
                    recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                }
            }
        }
    }
}
