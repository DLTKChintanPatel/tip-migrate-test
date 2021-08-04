// LINT_TAG 1F13C88FD98445E76DEEA44997CEC36C24F3B99375E08FEDE71C92627EE2A909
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
import com.tiptech.tipqaservices.dto.migration.MigrationAttachmentDTO;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.CustomDataCaptureService;
import com.tiptech.tipqaservices.service.MemoService;
import com.tiptech.tipqaservices.service.UserInfo;
import com.tiptech.tipqaservices.service.UtilService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "ApqTypeMigrationService")
public class ApqTypeMigrationService extends BaseMigrationService {
    final String recordType = "APQ Type";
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

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> apqTypes, List<String> businessUnitList) throws SQLException {
        Set<String> newApqTypes = apqTypes.stream().filter(apqType -> !exportTracker.getApqTypeSet().contains(apqType)).collect(Collectors.toSet());
        if (!newApqTypes.isEmpty()) {
            try {
                List<String> newApqTypeList = new ArrayList<>(newApqTypes);
                exportTracker.getApqTypeSet().addAll(newApqTypes);
                Set<String> notificationTemplates = new HashSet<>();

                List<ApqType> apqTypeList = apqTypeDAO.getApqTypeList(newApqTypeList, businessUnitList);
                Map<String, List<ApqTypeRptTypeRel>> apqReportTypeRelation = getApqReportRelMap(resultantMigrationDTO, exportTracker, newApqTypeList, businessUnitList);
                Map<String, List<ApqTaskPlanTmplt>> apqTaskPlanRelation = getApqTaskPlanRelMap(resultantMigrationDTO, exportTracker, newApqTypeList, businessUnitList);
                Map<String, List<ApqApprovals>> apqApprovalsRelation = getApqApprovalsRelMap(resultantMigrationDTO, exportTracker, newApqTypeList, businessUnitList);

                for (ApqType apqType : apqTypeList) {
                    ApqTypeMigrationDTO apqTypeMigrationDTO = new ApqTypeMigrationDTO();
                    newApqTypes.remove(apqType.getType());
                    apqTypeMigrationDTO.setApqType(apqType);
                    apqTypeMigrationDTO.setApqTypeCommentText(memoService.getMemoTextHtml(apqType.getCommentsMtsn(), "APQ", "A", apqType.getBusinessUnit()));

                    // Attachments
                    attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, apqType.getAttachmentGrp(), "APQ", apqType.getBusinessUnit());
                    // Notification templates
                    addNotificationTemplatesForType(apqType, notificationTemplates);
                    // Data Segements & UI Layouts
                    addDataSegmentsAndUILayout(resultantMigrationDTO, exportTracker, apqTypeMigrationDTO, apqType, businessUnitList);
                    // Approval Group Rels
                    apqTypeMigrationDTO.setApqApprovals(apqApprovalsRelation.get(apqType.getType()));
                    // Task Plan Template Rels
                    apqTypeMigrationDTO.setApqTaskPlanTmpltList(apqTaskPlanRelation.get(apqType.getType()));
                    // Process Report Rels
                    apqTypeMigrationDTO.setApqTypeRptTypeRelList(apqReportTypeRelation.get(apqType.getType()));

                    resultantMigrationDTO.getApqTypeList().add(apqTypeMigrationDTO);
                    exportTracker.logExportSuccess(recordType, apqType.getType());
                    newApqTypes.remove(apqType.getType());
                }
                notificationTemplateMigrationService.exportBatch(resultantMigrationDTO, exportTracker, notificationTemplates, "APQ", businessUnitList);

                for (String type : newApqTypes) {
                    exportTracker.logExportFailure(recordType, type, null);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", newApqTypes), ex);
                throw ex;
            }
        }
    }

    private Map<String, List<ApqTypeRptTypeRel>> getApqReportRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                    ExportTracker exportTracker,
                                                                    List<String> apqTypes,
                                                                    List<String> businessUnitList) {

        List<ApqTypeRptTypeRel> relations = apqTypeDAO.getApqTypeReportTypeRelList(apqTypes, businessUnitList);
        if (!relations.isEmpty()) {
            Set<String> apqRptTypes = relations.stream().map(ApqTypeRptTypeRel::getApqRptType).collect(Collectors.toSet());
            apqProcessReportMigrationService.exportBatch(resultantMigrationDTO, exportTracker, apqRptTypes, businessUnitList);
        }
        return ListUtils.groupList(relations, ApqTypeRptTypeRel::getApqType);
    }

    private Map<String, List<ApqTaskPlanTmplt>> getApqTaskPlanRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                     ExportTracker exportTracker,
                                                                     List<String> apqTypes,
                                                                     List<String> businessUnitList) {

        List<ApqTaskPlanTmplt> relations = apqTypeDAO.getApqTaskPlanTmpltList(apqTypes, businessUnitList);
        if (!relations.isEmpty()) {
            Set<String> templateNames = relations.stream().map(ApqTaskPlanTmplt::getTemplateName).collect(Collectors.toSet());
            gTaskPlanTemplateMigrationService.exportBatch(resultantMigrationDTO, exportTracker, templateNames, "APQ", businessUnitList);
        }
        return ListUtils.groupList(relations, ApqTaskPlanTmplt::getApqType);
    }

    private Map<String, List<ApqApprovals>> getApqApprovalsRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                 ExportTracker exportTracker,
                                                                 List<String> apqTypes,
                                                                 List<String> businessUnitList) {

        List<ApqApprovals> relations = apqTypeDAO.getApqApprovalsList(apqTypes, businessUnitList);
        if (!relations.isEmpty()) {
            List<String> approvalGrps = relations.stream().map(ApqApprovals::getGroupId).collect(Collectors.toList());
            approvalGroupMigrationService.exportBatch(resultantMigrationDTO, exportTracker, approvalGrps, businessUnitList);
        }
        return ListUtils.groupList(relations, ApqApprovals::getApqType);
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
            apqTypeMap = apqTypeHist.stream().collect(Collectors.toMap(ApqTypeHist::getType, Function.identity()));
        }
        return apqTypeMap;
    }

    private void saveOrUpdateApqType(ApqType apqType, String commentTxt, Date currentDate, Map<String, ApqTypeHist> existingApqTypes,
                                     ImportTracker importTracker, ImportTracker.OPERATION_TYPE operationType) {

        if (apqType.getAttachmentGrp() > 0) {
            String attachmentKey = AttachmentMigrationService.getKey(apqType.getAttachmentGrp(), "APQ", apqType.getBusinessUnit());
            Long grp = importTracker.getImportedAttachmentGrpMap().get(attachmentKey);
            apqType.setAttachmentGrp(isNull(grp) ? 0 : grp);
        }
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
        apqType.setCommentsMtsn(memoService.saveMemo("APQ", apqType.getBusinessUnit(), commentTxt, null));
        apqTypeDAO.saveOrUpdateApqType(apqType, apqType.getApqTypePk() == 0);
    }

    private void saveApprovalGroupRelations(ApqType apqType, List<ApqApprovals> apqApprovals, Date currentDate, ImportTracker importTracker) {
        if (!isNull(apqApprovals)) {
            for (ApqApprovals approval : apqApprovals) {
                RecordAndStatus<GApprGroups> recordAndStatus = importTracker.getRecordMapForImport().getApprovalGroupsMap().get(approval.getGroupId());
                if (!isNull(recordAndStatus) && recordAndStatus.getStatus() == MigrationEnums.MigrationStatus.PASS) {
                    approval.setApqApprovalsPk(0);
                    approval.setBusinessUnit(apqType.getBusinessUnit());
                    approval.setDateModified(currentDate);
                    approval.setWhoModified(userInfo.getLoginId());
                    approval.setOrigBusinessUnit(recordAndStatus.getRecord().getBusinessUnit());
                    apqTypeDAO.saveOrUpdate(approval);
                }
            }
        }
    }

    private void saveTaskPlanTemplateRelations(ApqType apqType, List<ApqTaskPlanTmplt> apqTaskPlanTmplts, ImportTracker importTracker) {
        if (!isNull(apqTaskPlanTmplts)) {
            for (ApqTaskPlanTmplt template : apqTaskPlanTmplts) {
                RecordAndStatus<GTaskPlanTemplateUpper> recordAndStatus = importTracker.getRecordMapForImport().getgTaskPlanTempMap().get(template.getTemplateName());
                if (!isNull(recordAndStatus) && recordAndStatus.getStatus() == MigrationEnums.MigrationStatus.PASS) {
                    template.setApqTypeTaskPlanTmpltPk(0);
                    template.setBusinessUnit(apqType.getBusinessUnit());
                    apqTypeDAO.saveOrUpdate(template);
                }
            }
        }
    }

    private void saveProcessReportRelations(ApqType apqType, List<ApqTypeRptTypeRel> apqTypeRptTypeRels, ImportTracker importTracker) {
        if (!isNull(apqTypeRptTypeRels)) {
            for (ApqTypeRptTypeRel rptRel : apqTypeRptTypeRels) {
                RecordAndStatus<ApqProcessReport> recordAndStatus = importTracker.getRecordMapForImport().getApqProcessRptMap().get(rptRel.getApqRptType());
                if (!isNull(recordAndStatus) && recordAndStatus.getStatus() == MigrationEnums.MigrationStatus.PASS) {
                    rptRel.setApqTypeRptTypeRelPk(0);
                    rptRel.setBusinessUnit(apqType.getBusinessUnit());
                    apqTypeDAO.saveOrUpdate(rptRel);
                }
            }
        }
    }

    private void saveOrUpdateApqTypeMigrationData(ResultantMigrationDTO migrationDTO, ApqTypeMigrationDTO apqTypeMigration, Date currentDate, Map<String, ApqTypeHist> existingApqTypes,
                                                  ImportTracker importTracker, ImportTracker.OPERATION_TYPE operationType) {
        ApqType apqType = apqTypeMigration.getApqType();
        // Apq Type data
        saveOrUpdateApqType(apqType, apqTypeMigration.getApqTypeCommentText(), currentDate, existingApqTypes, importTracker, operationType);

        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            // Delete existing relations
            apqTypeDAO.deleteApprovalGroupRelations(apqType.getType(), apqType.getBusinessUnit());
            apqTypeDAO.deleteTaskPlanTemplateRelations(apqType.getType(), apqType.getBusinessUnit());
            apqTypeDAO.deleteProcessReportRelations(apqType.getType(), apqType.getBusinessUnit());
        }

        // Approval Group Relations
        saveApprovalGroupRelations(apqType, apqTypeMigration.getApqApprovals(), currentDate, importTracker);
        // Task Plan Template Relations
        saveTaskPlanTemplateRelations(apqType, apqTypeMigration.getApqTaskPlanTmpltList(), importTracker);
        // Process Report Relations
        saveProcessReportRelations(apqType, apqTypeMigration.getApqTypeRptTypeRelList(), importTracker);
        // Custom Element & UI Layout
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
    }

    private void importChildEntityRecords(ImportTracker importTracker, ResultantMigrationDTO migrationDTO) {
        try {
            for (MigrationAttachmentDTO migrationAttachmentDTO : migrationDTO.getAttachments()) {
                attachmentMigrationService.importAttachmentGrp(importTracker, migrationAttachmentDTO.getAttachmentGrp(), migrationAttachmentDTO.getModuleType(), migrationAttachmentDTO.getBusinessUnit());
            }
            notificationTemplateMigrationService.importAllNotificationTemplates(migrationDTO, importTracker, importTracker.getConfiguration().getBusinessUnitList());
            customElementMigrationService.importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            apqProcessReportMigrationService.importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            approvalGroupMigrationService.importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            gTaskPlanTemplateMigrationService.importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
        } catch (Exception ex) {
            ex.printStackTrace();
        }
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getApqTypeList())
                && !resultantMigrationDTO.getApqTypeList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            Date currentDate = dateUtils.getCurrentDBDate();
            importChildEntityRecords(importTracker, resultantMigrationDTO);
            Map<String, ApqTypeHist> existingApqTypes = getExisitingApqTypeMap(resultantMigrationDTO.getApqTypeList(), businessUnitList);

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
        }
    }
}
