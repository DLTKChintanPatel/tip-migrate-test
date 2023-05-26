// LINT_TAG A93CD987EF3C0C8FDDFB18979773166BC152717D1D230C894CFACC94EC6C5D05
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.ApqTypeDAO;
import com.tiptech.tipqadatamodel.domain.ApqApprovals;
import com.tiptech.tipqadatamodel.domain.ApqProcessReport;
import com.tiptech.tipqadatamodel.domain.ApqTaskPlanTmplt;
import com.tiptech.tipqadatamodel.domain.ApqType;
import com.tiptech.tipqadatamodel.domain.ApqTypeHist;
import com.tiptech.tipqadatamodel.domain.ApqTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.CustomElementsRelDTO;
import com.tiptech.tipqaservices.dto.migration.ApqTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.CustomDataCaptureService;
import com.tiptech.tipqaservices.service.MemoService;
import com.tiptech.tipqaservices.service.UserInfo;
import com.tiptech.tipqaservices.service.UtilService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "ApqTypeMigrationService")
public class ApqTypeMigrationService extends BaseMigrationService {
    final String recordType = "APQ Type";
    final String approvalRelationLabel = "APQ Type to Approval Relation";
    final String taskPlanTemplateRelationLabel = "APQ Type to Task Plan Template Relation";
    final String reportTypeRelationLabel = "APQ Type to Report Type Relation";
    final String ImportExportKeyForList = "apqTypeList";
    final List<String> screensForUILayout = Arrays.asList(
            "apqIdentification",
            "apqProcessing",
            "apqClosure");

    @Autowired
    NotificationTemplateMigrationService notificationTemplateMigrationService;

    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    @Autowired
    GTaskPlanTemplateMigrationService gTaskPlanTemplateMigrationService;

    @Autowired
    ApqProcessReportMigrationService apqProcessReportMigrationService;

    @Autowired
    ApprovalGroupMigrationService approvalGroupMigrationService;

    @Autowired
    CustomElementMigrationService customElementMigrationService;

    @Autowired
    CustomDataCaptureService customDataCaptureService;

    @Autowired
    MemoService memoService;

    @Autowired
    UtilService utilService;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    @Autowired
    ApqTypeDAO apqTypeDAO;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> apqTypes,
                            List<String> businessUnitList) throws SQLException {
        exportBatch(resultantMigrationDTO, exportTracker, apqTypes, businessUnitList, false);
    }
    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> apqTypes,
                            List<String> businessUnitList, boolean isReadableSetup) throws SQLException {
        Set<String> newApqTypes = apqTypes.stream().filter(apqType -> !exportTracker.getApqTypeSet().contains(apqType) && !isNull(apqType)).collect(Collectors.toSet());
        if (!newApqTypes.isEmpty()) {
            try {
                List<String> newApqTypeList = new ArrayList<>(newApqTypes);
                exportTracker.getApqTypeSet().addAll(newApqTypes);
                Set<String> notificationTemplates = new HashSet<>();

                List<ApqType> apqTypeList = apqTypeDAO.getApqTypeList(newApqTypeList, businessUnitList);
                Map<String, List<ApqTypeRptTypeRel>> apqReportTypeRelation = getApqReportRelMap(resultantMigrationDTO, exportTracker, newApqTypeList, businessUnitList, isReadableSetup);
                Map<String, List<ApqTaskPlanTmplt>> apqTaskPlanRelation = getApqTaskPlanRelMap(resultantMigrationDTO, exportTracker, newApqTypeList, businessUnitList, isReadableSetup);
                Map<String, List<ApqApprovals>> apqApprovalsRelation = getApqApprovalsRelMap(resultantMigrationDTO, exportTracker, newApqTypeList, businessUnitList, isReadableSetup);

                for (ApqType apqType : apqTypeList) {
                    ApqTypeMigrationDTO apqTypeMigrationDTO = new ApqTypeMigrationDTO();
                    newApqTypes.remove(apqType.getType());
                    apqTypeMigrationDTO.setApqType(apqType);
                    apqTypeMigrationDTO.setApqTypeCommentText(memoService.getMemoTextHtml(apqType.getCommentsMtsn(), "APQ", "A", apqType.getBusinessUnit()));

                    if(!isReadableSetup) {
                        // Attachments
                        attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, apqType.getAttachmentGrp(), "APQ", apqType.getBusinessUnit());
                        // Notification templates
                        addNotificationTemplatesForType(apqType, notificationTemplates);
                        // Data Segements & UI Layouts
                        addDataSegmentsAndUILayout(resultantMigrationDTO, exportTracker, apqTypeMigrationDTO, apqType, businessUnitList);
                    }
                    String mapkey = isReadableSetup ? apqType.getRecordBusinessUnitKey() : apqType.getType();
                    // Approval Group Rels
                    apqTypeMigrationDTO.setApqApprovals(apqApprovalsRelation.getOrDefault(mapkey, new ArrayList<>()));
                    // Task Plan Template Rels
                    apqTypeMigrationDTO.setApqTaskPlanTmpltList(apqTaskPlanRelation.getOrDefault(mapkey, new ArrayList<>()));
                    // Process Report Rels
                    apqTypeMigrationDTO.setApqTypeRptTypeRelList(apqReportTypeRelation.getOrDefault(mapkey, new ArrayList<>()));

                    resultantMigrationDTO.getApqTypeList().add(apqTypeMigrationDTO);
                    exportTracker.logExportSuccess(recordType, apqType.getType());
                    newApqTypes.remove(apqType.getType());
                }
                if (!isReadableSetup) {
                    notificationTemplateMigrationService.exportBatch(resultantMigrationDTO, exportTracker, notificationTemplates, "APQ", businessUnitList);
                }

                for (String type : newApqTypes) {
                    exportTracker.logNotFound(recordType, type);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailureInBatch(recordType, newApqTypes, ex);
                throw ex;
            }
        }
    }

    private Map<String, List<ApqTypeRptTypeRel>> getApqReportRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                    ExportTracker exportTracker,
                                                                    List<String> apqTypes,
                                                                    List<String> businessUnitList,
                                                                    boolean isReadableSetup) {

        List<ApqTypeRptTypeRel> relations = apqTypeDAO.getApqTypeReportTypeRelList(apqTypes, businessUnitList);
        if (!relations.isEmpty()) {
            Set<String> apqRptTypes = relations.stream().map(ApqTypeRptTypeRel::getApqRptType).collect(Collectors.toSet());
            apqProcessReportMigrationService.exportBatch(resultantMigrationDTO, exportTracker, apqRptTypes, businessUnitList);
        }
        return ListUtils.groupList(relations, isReadableSetup? ApqTypeRptTypeRel::getParentRecordBusinessUnitKey : ApqTypeRptTypeRel::getApqType);
    }

    private Map<String, List<ApqTaskPlanTmplt>> getApqTaskPlanRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                     ExportTracker exportTracker,
                                                                     List<String> apqTypes,
                                                                     List<String> businessUnitList,
                                                                     boolean isReadableSetup) {

        List<ApqTaskPlanTmplt> relations = apqTypeDAO.getApqTaskPlanTmpltList(apqTypes, businessUnitList);
        if (!relations.isEmpty()) {
            Set<String> templateNames = relations.stream().map(ApqTaskPlanTmplt::getTemplateName).collect(Collectors.toSet());
            gTaskPlanTemplateMigrationService.exportBatch(resultantMigrationDTO, exportTracker, templateNames, "APQ", businessUnitList);
        }
        return ListUtils.groupList(relations, isReadableSetup? ApqTaskPlanTmplt::getParentRecordBusinessUnitKey : ApqTaskPlanTmplt::getApqType);
    }

    private Map<String, List<ApqApprovals>> getApqApprovalsRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                  ExportTracker exportTracker,
                                                                  List<String> apqTypes,
                                                                  List<String> businessUnitList,
                                                                  boolean isReadableSetup) {

        List<ApqApprovals> relations = apqTypeDAO.getApqApprovalsList(apqTypes, businessUnitList);
        if (!relations.isEmpty()) {
            List<String> approvalGrps = relations.stream().map(ApqApprovals::getGroupId).collect(Collectors.toList());
            approvalGroupMigrationService.exportBatch(resultantMigrationDTO, exportTracker, approvalGrps, businessUnitList);
        }
        return ListUtils.groupList(relations, isReadableSetup? ApqApprovals::getParentRecordBusinessUnitKey : ApqApprovals::getApqType);
    }

    private void addDataSegmentsAndUILayout(ResultantMigrationDTO resultantMigrationDTO,
                                            ExportTracker exportTracker,
                                            ApqTypeMigrationDTO apqTypeMigrationDTO,
                                            ApqType apqType,
                                            List<String> businessUnitList) throws SQLException {

        CustomElementsRelDTO relation = customDataCaptureService.getCustomElementsRelData(
                apqType.getType(),
                apqType.getApqTypePk(),
                apqType.getTypeRev(),
                apqType.getTypeRev(),
                "APQ",
                screensForUILayout,
                apqType.getBusinessUnit());

        if (!relation.getCustomElements().isEmpty() && "T".equals(exportTracker.getRequestParams().getExportDataSegments())) {
            Set<Long> elementPks = relation.getCustomElements().stream().map(CustomElementDTO::getGUiElementsPk).collect(Collectors.toSet());
            customElementMigrationService.exportBatch(resultantMigrationDTO, exportTracker, elementPks, "APQ", businessUnitList);
            apqTypeMigrationDTO.setgUiCustomRecords(relation.getgUiCustomRecords());
            apqTypeMigrationDTO.setgUiRecordsToElementsList(relation.getgUiRecordsToElementsList());
        }
        if ("T".equals(exportTracker.getRequestParams().getIncludeUiConfig())) {
            apqTypeMigrationDTO.setgUiLayoutList(relation.getgUiLayoutList());
        }
    }

    private void addNotificationTemplatesForType(ApqType apqType, Set<String> notificationTemplates) {
        if (!StringHelper.isNullorEmpty(apqType.getNotifiTempltEscalation())) {
            notificationTemplates.add(apqType.getNotifiTempltEscalation());
        }
        if (!StringHelper.isNullorEmpty(apqType.getNotifiTempltReassigned())) {
            notificationTemplates.add(apqType.getNotifiTempltReassigned());
        }
        if (!StringHelper.isNullorEmpty(apqType.getNotifiTempltTaskCompleted())) {
            notificationTemplates.add(apqType.getNotifiTempltTaskCompleted());
        }
        if (!StringHelper.isNullorEmpty(apqType.getNotifiTempltWarnUser())) {
            notificationTemplates.add(apqType.getNotifiTempltWarnUser());
        }
    }

    private Map<String, ApqTypeHist> getExisitingApqTypeMap(List<ApqTypeMigrationDTO> apqTypeMigrationDTOList, List<String> businessUnitList) {
        List<String> typeCodes = apqTypeMigrationDTOList.stream().map(x -> x.getApqType().getType()).collect(Collectors.toList());
        List<ApqTypeHist> apqTypeHist = apqTypeDAO.getApqTypeHistWithMaxRev(typeCodes, businessUnitList);
        Map<String, ApqTypeHist> apqTypeMap = new HashMap<>();
        if (!isNull(apqTypeHist)) {
            apqTypeMap = ListUtils.listToMap(apqTypeHist, ApqTypeHist::getType);
        }
        return apqTypeMap;
    }

    private void saveOrUpdateApqType(ApqType apqType, String commentTxt, Date currentDate, Map<String, ApqTypeHist> existingApqTypes,
                                     ImportTracker importTracker, ImportTracker.OPERATION_TYPE operationType) throws IOException {

        String srcBusinessUnit = apqType.getBusinessUnit();
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            ApqTypeHist previousRecord = existingApqTypes.get(apqType.getType());
            ApqType existingTypeRecord = apqTypeDAO.getApqType(previousRecord.getType(), previousRecord.getBusinessUnit());
            apqType.setApqTypePk(isNull(existingTypeRecord) ? 0 : previousRecord.getApqTypePk());
            apqType.setTypeRev(previousRecord.getTypeRev() + 1);
            apqType.setBusinessUnit(previousRecord.getBusinessUnit());
        } else {
            apqType.setApqTypePk(0);
            apqType.setTypeRev(1);
            apqType.setBusinessUnit(userInfo.getBusinessUnit());
        }
        apqType.setDateModified(currentDate);
        apqType.setWhoModified(userInfo.getLoginId());
        apqType.setCommentsMtsn(memoService.saveMemoHtml("APQ", apqType.getBusinessUnit(), commentTxt, 0L));
        apqType.setAttachmentGrp(attachmentMigrationService.importAttachmentGrp(importTracker, apqType.getAttachmentGrp(), "APQ", srcBusinessUnit, apqType.getBusinessUnit()));
        apqTypeDAO.saveOrUpdateApqType(apqType, apqType.getApqTypePk() == 0);
    }

    private void saveApprovalGroupRelations(ApqType apqType, List<ApqApprovals> apqApprovals, Date currentDate, ImportTracker importTracker) {
        if (!isNull(apqApprovals)) {
            for (ApqApprovals approval : apqApprovals) {
                try {
                    RecordAndStatus<GApprGroups> recordAndStatus = importTracker.getRecordMapForImport().getApprovalGroupsMap().get(approval.getGroupId());
                    if (!isNull(recordAndStatus) && recordAndStatus.getStatus() == MigrationEnums.MigrationStatus.PASS) {
                        approval.setApqApprovalsPk(0);
                        approval.setBusinessUnit(apqType.getBusinessUnit());
                        approval.setDateModified(currentDate);
                        approval.setWhoModified(userInfo.getLoginId());
                        approval.setOrigBusinessUnit(recordAndStatus.getRecord().getBusinessUnit());
                        apqTypeDAO.saveOrUpdate(approval);
                        importTracker.logSaveSuccessful(approvalRelationLabel, approval.getGroupId(), ImportTracker.OPERATION_TYPE.INSERT);
                    } else {
                        importTracker.logSkipRecord(approvalRelationLabel, approval.getGroupId(), "Approval Group");
                    }
                } catch (Exception ex) {
                    importTracker.logException(approvalRelationLabel, approval.getGroupId(), ImportTracker.OPERATION_TYPE.INSERT, ex);
                }
            }
        }
    }

    private void saveTaskPlanTemplateRelations(ApqType apqType, List<ApqTaskPlanTmplt> apqTaskPlanTmplts, ImportTracker importTracker) {
        if (!isNull(apqTaskPlanTmplts)) {
            for (ApqTaskPlanTmplt template : apqTaskPlanTmplts) {
                try {
                    RecordAndStatus<GTaskPlanTemplateUpper> recordAndStatus = importTracker.getRecordMapForImport().getgTaskPlanTempMap().get(template.getTemplateName());
                    if (!isNull(recordAndStatus) && recordAndStatus.getStatus() == MigrationEnums.MigrationStatus.PASS) {
                        template.setApqTypeTaskPlanTmpltPk(0);
                        template.setBusinessUnit(apqType.getBusinessUnit());
                        apqTypeDAO.saveOrUpdate(template);
                        importTracker.logSaveSuccessful(taskPlanTemplateRelationLabel, template.getTemplateName(), ImportTracker.OPERATION_TYPE.INSERT);
                    } else {
                        importTracker.logSkipRecord(taskPlanTemplateRelationLabel, template.getTemplateName(), "Task Plan Template");
                    }
                } catch (Exception ex) {
                    importTracker.logException(taskPlanTemplateRelationLabel, template.getTemplateName(), ImportTracker.OPERATION_TYPE.INSERT, ex);
                }
            }
        }
    }

    private void saveProcessReportRelations(ApqType apqType, List<ApqTypeRptTypeRel> apqTypeRptTypeRels, ImportTracker importTracker) {
        if (!isNull(apqTypeRptTypeRels)) {
            for (ApqTypeRptTypeRel rptRel : apqTypeRptTypeRels) {
                try {
                    RecordAndStatus<ApqProcessReport> recordAndStatus = importTracker.getRecordMapForImport().getApqProcessRptMap().get(rptRel.getApqRptType());
                    if (!isNull(recordAndStatus) && recordAndStatus.getStatus() == MigrationEnums.MigrationStatus.PASS) {
                        rptRel.setApqTypeRptTypeRelPk(0);
                        rptRel.setBusinessUnit(apqType.getBusinessUnit());
                        apqTypeDAO.saveOrUpdate(rptRel);
                        importTracker.logSaveSuccessful(reportTypeRelationLabel, rptRel.getApqRptType(), ImportTracker.OPERATION_TYPE.INSERT);
                    } else {
                        importTracker.logSkipRecord(reportTypeRelationLabel, rptRel.getApqRptType(), "APQ Report Type");
                    }
                } catch (Exception ex) {
                    importTracker.logException(reportTypeRelationLabel, rptRel.getApqRptType(), ImportTracker.OPERATION_TYPE.INSERT, ex);
                }
            }
        }
    }

    private <T> void deleteApqTypeRelations(List<String> businessUnitList, String apqType, String typeField, Class<T> className, String label, ImportTracker tracker) {
        try {
            apqTypeDAO.deleteApqTypeRelations(businessUnitList, apqType, typeField, className);
            tracker.logSaveSuccessful(makeExistingRelationLabel(label), null, ImportTracker.OPERATION_TYPE.DELETE, true);
        } catch (Exception ex) {
            tracker.logException(makeExistingRelationLabel(label), null, ImportTracker.OPERATION_TYPE.DELETE, ex);
        }
    }

    private void saveOrUpdateApqTypeMigrationData(ResultantMigrationDTO migrationDTO, ApqTypeMigrationDTO apqTypeMigration, Date currentDate, Map<String, ApqTypeHist> existingApqTypes,
                                                  ImportTracker importTracker, ImportTracker.OPERATION_TYPE operationType) throws IOException {
        ApqType apqType = apqTypeMigration.getApqType();
        // Apq Type data
        importTracker.logProcessing(recordType, apqType.getType());
        saveOrUpdateApqType(apqType, apqTypeMigration.getApqTypeCommentText(), currentDate, existingApqTypes, importTracker, operationType);

        // Delete existing relations
        deleteApqTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), apqType.getType(), "apqType", ApqApprovals.class, approvalRelationLabel, importTracker);
        deleteApqTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), apqType.getType(), "apqType", ApqTaskPlanTmplt.class, taskPlanTemplateRelationLabel, importTracker);
        deleteApqTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), apqType.getType(), "apqType", ApqTypeRptTypeRel.class, reportTypeRelationLabel, importTracker);

        // Approval Group Relations
        saveApprovalGroupRelations(apqType, apqTypeMigration.getApqApprovals(), currentDate, importTracker);
        // Task Plan Template Relations
        saveTaskPlanTemplateRelations(apqType, apqTypeMigration.getApqTaskPlanTmpltList(), importTracker);
        // Process Report Relations
        saveProcessReportRelations(apqType, apqTypeMigration.getApqTypeRptTypeRelList(), importTracker);
        // Custom Element & UI Layout
        importTracker.logProcessing(recordType + " " + ImportTracker.UI_CONFIGURATION_AND_DATA_SEGMENT, apqType.getType());
        customElementMigrationService.saveCustomElementRelRecordsAndUILayout(
                migrationDTO,
                apqType.getType(),
                apqType.getApqTypePk(),
                apqType.getTypeRev(),
                apqType.getTypeRev(),
                apqType.getBusinessUnit(),
                currentDate,
                apqTypeMigration.getgUiCustomRecords(),
                apqTypeMigration.getgUiRecordsToElementsList(),
                apqTypeMigration.getgUiLayoutList(),
                importTracker);
        importTracker.logSaveSuccessful(recordType, apqTypeMigration.getApqType().getType(), operationType);
    }

    private void importChildEntityRecords(ImportTracker importTracker, ResultantMigrationDTO migrationDTO) {
        try {
            notificationTemplateMigrationService.importAllNotificationTemplates(migrationDTO, importTracker, importTracker.getConfiguration().getBusinessUnitList());
            customElementMigrationService.importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            apqProcessReportMigrationService.importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            approvalGroupMigrationService.importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            gTaskPlanTemplateMigrationService.importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
        } catch (Exception ex) {
            importTracker.logDependencyException(recordType, ex);
        }
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getApqTypeList())
                && !resultantMigrationDTO.getApqTypeList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                importChildEntityRecords(importTracker, resultantMigrationDTO);
                Map<String, ApqTypeHist> existingApqTypes = getExisitingApqTypeMap(resultantMigrationDTO.getApqTypeList(), importTracker.getConfiguration().getBusinessUnitList());

                for (ApqTypeMigrationDTO apqTypeMigration : resultantMigrationDTO.getApqTypeList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(
                            existingApqTypes.get(apqTypeMigration.getApqType().getType()) != null,
                            importTracker);

                    if (!isNull(operationType)) {
                        try {
                            saveOrUpdateApqTypeMigrationData(resultantMigrationDTO, apqTypeMigration, currentDate, existingApqTypes, importTracker, operationType);
                            importTracker.logSaveSuccessful(recordType, apqTypeMigration.getApqType().getType(), operationType);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, apqTypeMigration.getApqType().getType(), operationType, ex);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, apqTypeMigration.getApqType().getType());
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }
}
