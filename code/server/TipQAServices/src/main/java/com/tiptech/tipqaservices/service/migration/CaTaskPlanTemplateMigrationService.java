// LINT_TAG 200F97BDF7471FB98AE842D0D5B8B2C2CA5C712F66D0FCA882966C63CC87A769
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.domain.CaTaskPlanTemplateLower;
import com.tiptech.tipqadatamodel.domain.CaTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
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

@Service(value = "CaTaskPlanTemplateMigrationService")
public class CaTaskPlanTemplateMigrationService extends BaseMigrationService {
    final String recordType = "CA Task Plan Template";
    final String relationLabel = "CA Task Plan Template Lower";
    final String ImportExportKeyForList = "caTaskPlanTemplates";

    @Autowired
    CorrectiveActionDAO correctiveActionDAO;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    @Autowired
    MemoService memoService;

    @Autowired
    GCaCodeMigrationService gCaCodeMigrationService;

    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> templateNames, List<String> businessUnitList) {
        boolean success = true;
        Set<String> filteredTemplateNames = templateNames.stream().filter(template -> !exportTracker.getCaTaskPlanTemplateSet().contains(template) && !StringHelper.isNullorEmpty(template)).collect(Collectors.toSet());
        if (!filteredTemplateNames.isEmpty()) {
            try {
                List<CaTaskPlanTemplateUpper> caTaskPlanTemplateUpperList = correctiveActionDAO.getCaTaskPlanTemplateUpperList(new ArrayList<>(filteredTemplateNames), businessUnitList);
                List<Long> ulsnList = caTaskPlanTemplateUpperList.stream().map(CaTaskPlanTemplateUpper::getTemplateUlsn).collect(Collectors.toList());
                List<CaTaskPlanTemplateLower> caTaskPlanTemplateLowerList = correctiveActionDAO.getCaTaskPlanTemplateLowerListByUlsn(ulsnList, businessUnitList);
                Map<Long, List<CaTaskPlanTemplateLower>> ulsnToLowerMap = ListUtils.groupList(caTaskPlanTemplateLowerList, CaTaskPlanTemplateLower::getTemplateUlsn);
                exportCorrectCodes(resultantMigrationDTO, exportTracker, caTaskPlanTemplateLowerList, businessUnitList);
                exportTracker.getCaTaskPlanTemplateSet().addAll(filteredTemplateNames);

                for (CaTaskPlanTemplateUpper upper : caTaskPlanTemplateUpperList) {
                    upper.setCaTaskPlanTemplateLowerList(ulsnToLowerMap.getOrDefault(upper.getTemplateUlsn(), new ArrayList<>()));
                    for (CaTaskPlanTemplateLower lower : upper.getCaTaskPlanTemplateLowerList()) {
                        lower.setTaskPlanString(memoService.getMemoTextHtml(lower.getTaskPlanMtsn(), "CA", "A", lower.getBusinessUnit()));
                        attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, lower.getAttachGrpTaskPlan(), "G", lower.getBusinessUnit());
                    }
                    resultantMigrationDTO.getCaTaskPlanTemplateUpperList().add(upper);
                    filteredTemplateNames.remove(upper.getTemplateName());
                    exportTracker.logExportSuccess(recordType, upper.getTemplateName());
                }
                for (String templateName : filteredTemplateNames) {
                    exportTracker.logNotFound(recordType, templateName);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", filteredTemplateNames), ex);
                success = false;
            }
        }
        return success;
    }

    private void exportCorrectCodes(ResultantMigrationDTO resultantMigrationDTO,
                                    ExportTracker exportTracker,
                                    List<CaTaskPlanTemplateLower> caTaskPlanTemplateLowerList,
                                    List<String> businessUnitList) {

        Set<String> correctCodes = caTaskPlanTemplateLowerList.stream().map(CaTaskPlanTemplateLower::getCorrectCode).collect(Collectors.toSet());
        gCaCodeMigrationService.exportBatch(resultantMigrationDTO, exportTracker, "CA", correctCodes, businessUnitList);
    }

    private Map<String, CaTaskPlanTemplateUpper> getExistingTaskPlanTemplateUpperMap(List<CaTaskPlanTemplateUpper> taskPlanTemplateUpperList, List<String> businessUnitList) {
        List<String> templateNames = taskPlanTemplateUpperList.stream().map(CaTaskPlanTemplateUpper::getTemplateName).collect(Collectors.toList());
        List<CaTaskPlanTemplateUpper> existingList = correctiveActionDAO.getCaTaskPlanTemplateUpperList(templateNames, businessUnitList);
        Map<String, CaTaskPlanTemplateUpper> existingTaskPlanTempUpperMap = new HashMap<>();
        if (!isNull(existingList)) {
            existingTaskPlanTempUpperMap = ListUtils.listToMap(existingList, CaTaskPlanTemplateUpper::getTemplateName);
        }
        return existingTaskPlanTempUpperMap;
    }

    private void saveOrUpdateTaskPlanTemplate(ImportTracker.OPERATION_TYPE operationType,
                                              CaTaskPlanTemplateUpper upper,
                                              Date currentDate,
                                              ImportTracker importTracker,
                                              Map<String, CaTaskPlanTemplateUpper> existingTaskPlanTempUpperMap) {
        importTracker.logProcessing(recordType, upper.getTemplateName());
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            CaTaskPlanTemplateUpper previousRecord = existingTaskPlanTempUpperMap.get(upper.getTemplateName());
            // Delete Lower data if overwriting
            try {
                correctiveActionDAO.deleteAllCaTaskUpperDataFromLower(previousRecord.getTemplateUlsn(), previousRecord.getBusinessUnit());
                importTracker.logSaveSuccessful(relationLabel, null, ImportTracker.OPERATION_TYPE.DELETE, true);
            } catch (Exception ex) {
                importTracker.logException(relationLabel, null, ImportTracker.OPERATION_TYPE.DELETE, ex);
            }
            upper.setCaTaskPlanTemplateUppPk(previousRecord.getCaTaskPlanTemplateUppPk());
            upper.setTemplateUlsn(previousRecord.getTemplateUlsn());
            upper.setBusinessUnit(previousRecord.getBusinessUnit());
        } else {
            upper.setCaTaskPlanTemplateUppPk(0);
            upper.setTemplateUlsn(0);
            upper.setBusinessUnit(userInfo.getBusinessUnit());
        }
        List<CaTaskPlanTemplateLower> updatedLowerList = new ArrayList<>();
        for (CaTaskPlanTemplateLower lower : upper.getCaTaskPlanTemplateLowerList()) {
            try {
                if (validateImportedRecord(importTracker.getRecordMapForImport().getCorrectCodeMap(), lower.getCorrectCode(), lower.getCorrectCode()) != null) {
                    String srcBusinessUnit = lower.getBusinessUnit();
                    lower.setTemplateLlsn(0);
                    lower.setCaTaskPlanTemplateLowPk(0);
                    lower.setTemplateUlsn(upper.getTemplateUlsn());
                    lower.setWhoModified(userInfo.getLoginId());
                    lower.setDateModified(currentDate);
                    lower.setBusinessUnit(upper.getBusinessUnit());
                    lower.setTaskPlanMtsn(memoService.saveMemoHtml(
                            "CA",
                            lower.getBusinessUnit(),
                            lower.getTaskPlanString(),
                            lower.getTaskPlanMtsn()));
                    lower.setAttachGrpTaskPlan(attachmentMigrationService.importAttachmentGrp(importTracker, lower.getAttachGrpTaskPlan(), "G", srcBusinessUnit, lower.getBusinessUnit()));
                    updatedLowerList.add(lower);
                    importTracker.logSaveSuccessful(relationLabel, lower.getCorrectCode(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(relationLabel, lower.getCorrectCode(), "Correct Code");
                }
            } catch (Exception ex) {
                importTracker.logException(relationLabel, lower.getCorrectCode(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
        upper.setCaTaskPlanTemplateLowerList(updatedLowerList);
        correctiveActionDAO.saveOrUpdateCaTaskPlanTemplate(upper);
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getCaTaskPlanTemplateUpperList())
                && !resultantMigrationDTO.getCaTaskPlanTemplateUpperList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                Map<String, CaTaskPlanTemplateUpper> existingTaskPlanTempMap = getExistingTaskPlanTemplateUpperMap(resultantMigrationDTO.getCaTaskPlanTemplateUpperList(), businessUnitList);

                // Child Entity import
                gCaCodeMigrationService.importBatch(importTracker, resultantMigrationDTO, businessUnitList);

                for (CaTaskPlanTemplateUpper upper : resultantMigrationDTO.getCaTaskPlanTemplateUpperList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingTaskPlanTempMap.get(upper.getTemplateName()) != null, importTracker);
                    RecordAndStatus<CaTaskPlanTemplateUpper> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getCaTaskPlanTempMap(), upper.getTemplateName(), upper);
                    if (!isNull(operationType)) {
                        try {
                            saveOrUpdateTaskPlanTemplate(operationType, upper, currentDate, importTracker, existingTaskPlanTempMap);
                            importTracker.logSaveSuccessful(recordType, upper.getTemplateName(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, upper.getTemplateName(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, upper.getTemplateName());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }
}
