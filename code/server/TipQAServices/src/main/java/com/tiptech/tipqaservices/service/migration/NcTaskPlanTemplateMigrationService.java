// LINT_TAG 8709AD26197ACD1D747A755E261000B19F08DF30C27BC7F6E63DC921127B1FC0
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.NonconformanceGeneralDAO;
import com.tiptech.tipqadatamodel.domain.NcTaskPlanTemplateLower;
import com.tiptech.tipqadatamodel.domain.NcTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.domain.ZNextId;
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

import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "NcTaskPlanTemplateMigrationService")
public class NcTaskPlanTemplateMigrationService extends BaseMigrationService {
    final String recordType = "NC Task Plan Template";
    final String ImportExportKeyForList = "ncTaskPlanTemplateList";

    @Autowired
    NonconformanceGeneralDAO nonconformanceGeneralDAO;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    @Autowired
    MemoService memoService;

    @Autowired
    NcTaskCodeMigrationService ncTaskCodeMigrationService;

    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> templateNames, List<String> businessUnitList) throws SQLException {
        Set<String> newTemplates = templateNames.stream().filter(template -> !exportTracker.getNcTaskPlanTemplateSet().contains(template) && !StringHelper.isNullorEmpty(template)).collect(Collectors.toSet());
        if (!newTemplates.isEmpty()) {
            try {
                List<NcTaskPlanTemplateUpper> upperList = nonconformanceGeneralDAO.getNcTaskPlanTemplateUpperList(new ArrayList<>(newTemplates), businessUnitList);
                if (!upperList.isEmpty()) {
                    List<Long> ulsnList = upperList.stream().map(NcTaskPlanTemplateUpper::getTemplateUlsn).collect(Collectors.toList());
                    List<NcTaskPlanTemplateLower> lowerList = nonconformanceGeneralDAO.getNcTaskPlanTemplateLowerListByUlsn(ulsnList, businessUnitList);
                    Map<Long, List<NcTaskPlanTemplateLower>> ulsnToLowerMap = ListUtils.groupList(lowerList, NcTaskPlanTemplateLower::getTemplateUlsn);
                    exportTaskCodes(resultantMigrationDTO, exportTracker, lowerList, businessUnitList);
                    exportTracker.getNcTaskPlanTemplateSet().addAll(newTemplates);

                    for (NcTaskPlanTemplateUpper upper : upperList) {
                        upper.setLowerList(ulsnToLowerMap.getOrDefault(upper.getTemplateUlsn(), new ArrayList<>()));
                        for (NcTaskPlanTemplateLower lower : upper.getLowerList()) {
                            lower.setTaskPlanMtsnText(memoService.getMemoTextHtml(lower.getTaskPlanMtsn(), "NC", "A", lower.getBusinessUnit()));
                            attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, lower.getAttachGrpTaskPlan(), "NC", lower.getBusinessUnit());
                        }
                        resultantMigrationDTO.getNcTaskPlanTemplateUpperList().add(upper);
                        newTemplates.remove(upper.getTemplateName());
                        exportTracker.logExportSuccess(recordType, upper.getTemplateName());
                    }
                }
                for (String templateName : newTemplates) {
                    exportTracker.logNotFound(recordType, templateName);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", newTemplates), ex);
                throw ex;
            }
        }
    }

    private void exportTaskCodes(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                 List<NcTaskPlanTemplateLower> lowerList, List<String> businessUnitList) throws SQLException {

        ncTaskCodeMigrationService.exportBatch(
                resultantMigrationDTO,
                exportTracker,
                lowerList.stream().map(NcTaskPlanTemplateLower::getTaskCode).collect(Collectors.toSet()),
                businessUnitList
        );
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && resultantMigrationDTO.getNcTaskPlanTemplateUpperList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                Map<String, NcTaskPlanTemplateUpper> existingTaskPlanTemp = getExistingTaskPlanTemplateUpperMap(resultantMigrationDTO.getNcTaskPlanTemplateUpperList(), businessUnitList);
                ncTaskCodeMigrationService.importBatch(importTracker, resultantMigrationDTO);

                for (NcTaskPlanTemplateUpper upper : resultantMigrationDTO.getNcTaskPlanTemplateUpperList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingTaskPlanTemp.get(upper.getTemplateName()) != null, importTracker);
                    RecordAndStatus<NcTaskPlanTemplateUpper> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getNcTaskPlanMap(), upper.getTemplateName(), upper);
                    if (!isNull(operationType)) {
                        try {
                            importNcTaskPlanTemplateUpper(upper, currentDate, importTracker, operationType, existingTaskPlanTemp);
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

    private Map<String, NcTaskPlanTemplateUpper> getExistingTaskPlanTemplateUpperMap(List<NcTaskPlanTemplateUpper> upperList, List<String> businessUnitList) {
        List<String> templateNames = upperList.stream().map(NcTaskPlanTemplateUpper::getTemplateName).collect(Collectors.toList());
        List<NcTaskPlanTemplateUpper> existingList = nonconformanceGeneralDAO.getNcTaskPlanTemplateUpperList(templateNames, businessUnitList);
        Map<String, NcTaskPlanTemplateUpper> existingMap = new HashMap<>();
        if (!isNull(existingList)) {
            existingMap = ListUtils.listToMap(existingList, NcTaskPlanTemplateUpper::getTemplateName);
        }
        return existingMap;
    }

    private void importNcTaskPlanTemplateUpper(NcTaskPlanTemplateUpper upper, Date currentDate, ImportTracker importTracker,
                                               ImportTracker.OPERATION_TYPE operationType, Map<String, NcTaskPlanTemplateUpper> existingTaskPlanTemp) throws IOException {
        importTracker.logProcessing(recordType, upper.getTemplateName());
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            NcTaskPlanTemplateUpper previousRecord = existingTaskPlanTemp.get(upper.getTemplateName());
            nonconformanceGeneralDAO.deleteLowerTemplateDataByULSN(previousRecord.getTemplateUlsn(), previousRecord.getBusinessUnit());
            upper.setNcTaskPlanTemplateUppPk(previousRecord.getNcTaskPlanTemplateUppPk());
            upper.setBusinessUnit(previousRecord.getBusinessUnit());
            upper.setTemplateUlsn(previousRecord.getTemplateUlsn());
        } else {
            upper.setNcTaskPlanTemplateUppPk(0);
            upper.setBusinessUnit(userInfo.getBusinessUnit());
            ZNextId nextId = nonconformanceGeneralDAO.getNext("NC_TASK_PLAN_TEMPLATE_UPPER", upper.getBusinessUnit(), "TEMPLATE_ULSN");
            upper.setTemplateUlsn(nextId.getNextId());
        }
        upper.setDateModified(currentDate);
        upper.setWhoModified(userInfo.getLoginId());
        nonconformanceGeneralDAO.saveOrUpdate(upper);
        importNcTaskPlanTemplateLower(upper, currentDate, importTracker);
    }

    private void importNcTaskPlanTemplateLower(NcTaskPlanTemplateUpper upper, Date currentDate, ImportTracker importTracker) throws IOException {
        String relationName = "NC task Plan Template Lower";
        for (NcTaskPlanTemplateLower lower : upper.getLowerList()) {
            String details = lower.getTaskCode();
            try {
                if (importedRecordPassed(importTracker.getRecordMapForImport().getgTaskCodeMap(), lower.getTaskCode())) {
                    String srcBusinessUnit = lower.getBusinessUnit();
                    ZNextId nextId = nonconformanceGeneralDAO.getNext("NC_TASK_PLAN_TEMPLATE_LOWER", upper.getBusinessUnit(), "TEMPLATE_LLSN");
                    lower.setNcTaskPlanTemplateLowPk(0);
                    lower.setTemplateLlsn(nextId.getNextId());
                    lower.setTemplateUlsn(upper.getTemplateUlsn());
                    lower.setWhoModified(userInfo.getLoginId());
                    lower.setBusinessUnit(upper.getBusinessUnit());
                    lower.setDateModified(currentDate);
                    lower.setTaskPlanMtsn(memoService.saveMemoHtml(
                            "NC",
                            lower.getBusinessUnit(),
                            lower.getTaskPlanMtsnText(),
                            lower.getTaskPlanMtsn())
                    );
                    lower.setAttachGrpTaskPlan(attachmentMigrationService.importAttachmentGrp(
                            importTracker,
                            lower.getAttachGrpTaskPlan(),
                            "NC",
                            srcBusinessUnit,
                            lower.getBusinessUnit())
                    );
                    nonconformanceGeneralDAO.saveOrUpdate(lower);
                    importTracker.logSaveSuccessful(relationName, details, ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(relationName, details, "Task Code");
                }
            } catch (Exception ex) {
                importTracker.logException(relationName, details, ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }
}
