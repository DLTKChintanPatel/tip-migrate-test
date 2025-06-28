// LINT_TAG 714821BC8520CD7407C866D19DCC64E7393A803FC3D006BEAA8E6C39EA8D3E94
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.FmeTypeDAO;
import com.tiptech.tipqadatamodel.domain.FmeApprovals;
import com.tiptech.tipqadatamodel.domain.FmeType;
import com.tiptech.tipqadatamodel.domain.FmeTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.FmeTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.dto.RecordIdentityInfo;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.FmeTypeMigrationDTO;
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
import java.util.Arrays;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "FmeTypeMigrationService")
public class FmeTypeMigrationService extends BaseMigrationService {
    final String recordType = "FME Type";
    final String approvalGroupRelation = "FME Type to ApprovalGroup Relation";
    final String reportTypeRelation = "FME Type to ReportType Relation";
    final String caTypeRelation = "FME Type to CaType Relation";
    final String ImportExportKeyForList = "fmeTypeList";
    final List<String> screensForUILayout = Arrays.asList(
            "fmeIdentification",
            "fmeProcessing",
            "fmeClosure");

    @Autowired
    FmeTypeDAO fmeTypeDAO;

    @Autowired
    ApprovalGroupMigrationService approvalGroupMigrationService;

    @Autowired
    CaTypeMigrationService caTypeMigrationService;

    @Autowired
    FmeProcessReportMigrationService fmeProcessReportMigrationService;

    @Autowired
    CustomElementMigrationService customElementMigrationService;

    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    @Autowired
    NotificationTemplateMigrationService notificationTemplateMigrationService;

    @Autowired
    MemoService memoService;

    @Autowired
    UserInfo userInfo;

    @Autowired
    DateUtils dateUtils;

    public static String getKey(FmeTypeMigrationDTO dto) {
        return dto.getFmeType().getType();
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> fmeTypes,
                            List<String> businessUnitList) throws SQLException {
        exportBatch(resultantMigrationDTO, exportTracker, fmeTypes, businessUnitList, false);
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                            Set<String> fmeTypes, List<String> businessUnitList, boolean isReadableSetup) throws SQLException {

        Set<String> newFmeTypes = fmeTypes.stream().filter(type -> !exportTracker.getFmeTypeSet().contains(type)).collect(Collectors.toSet());
        if (!newFmeTypes.isEmpty()) {
            try {
                List<String> newFmeTypesList = new ArrayList<>(newFmeTypes);
                List<FmeType> fmeTypeList = fmeTypeDAO.getFmeTypeList(newFmeTypesList, businessUnitList);
                exportTracker.getFmeTypeSet().addAll(newFmeTypes);

                Set<String> templateNames = new HashSet<>();
                Map<String, List<FmeApprovals>> approvalGroupRel = getApprovalGroupRelMap(resultantMigrationDTO, exportTracker, newFmeTypesList, businessUnitList, isReadableSetup);
                Map<String, List<FmeTypeCaTypeRel>> caTypeRel = getCaTypeRelMap(resultantMigrationDTO, exportTracker, newFmeTypesList, businessUnitList, isReadableSetup);
                Map<String, List<FmeTypeRptTypeRel>> reportTypeRel = getReportTypeRelMap(resultantMigrationDTO, exportTracker, newFmeTypesList, businessUnitList, isReadableSetup);

                for (FmeType fmeType : fmeTypeList) {
                    addTemplateNames(fmeType, templateNames);
                    FmeTypeMigrationDTO dto = new FmeTypeMigrationDTO();
                    dto.setFmeType(fmeType);

                    String mapKey = isReadableSetup ? fmeType.getRecordBusinessUnitKey() : fmeType.getType();
                    dto.setFmeApprovalsList(approvalGroupRel.getOrDefault(mapKey, new ArrayList<>()));
                    dto.setFmeTypeCaTypeRelList(caTypeRel.getOrDefault(mapKey, new ArrayList<>()));
                    dto.setFmeTypeRptTypeRelList(reportTypeRel.getOrDefault(mapKey, new ArrayList<>()));

                    if(!isReadableSetup) {
                        customElementMigrationService.populateUiLayoutInMigrationDTO(
                                resultantMigrationDTO,
                                exportTracker,
                                dto,
                                fmeType.getType(),
                                fmeType.getFmeTypePk(),
                                fmeType.getTypeRev(),
                                fmeType.getTypeRev(),
                                "FME",
                                screensForUILayout,
                                fmeType.getBusinessUnit(),
                                businessUnitList
                        );
                    }

                    dto.setCommentsMtsnText(memoService.getMemoTextHtml(fmeType.getCommentsMtsn(), "FME", "A", fmeType.getBusinessUnit()));
                    if(!isReadableSetup) {
                        attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, fmeType.getAttachmentGrp(), "FME", fmeType.getBusinessUnit());
                    }
                    resultantMigrationDTO.getFmeTypeList().add(dto);
                    newFmeTypes.remove(fmeType.getType());
                    exportTracker.logExportSuccess(recordType, fmeType.getType());
                }

                if(!isReadableSetup) {
                    notificationTemplateMigrationService.exportBatch(resultantMigrationDTO, exportTracker, templateNames, "FME", businessUnitList);
                }

                for (String type : newFmeTypes) {
                    exportTracker.logNotFound(recordType, type);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailureInBatch(recordType, newFmeTypes, ex);
                throw ex;
            }
        }
    }

    private Map<String, List<FmeApprovals>> getApprovalGroupRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                                   List<String> fmeTypes, List<String> businessUnitList, boolean isReadableSetup) {
        List<FmeApprovals> fmeApprovals = fmeTypeDAO.getFmeRelDataList(businessUnitList, fmeTypes, "fmeType", FmeApprovals.class);
        Set<String> approvalGroups = fmeApprovals.stream().map(FmeApprovals::getGroupId).collect(Collectors.toSet());
        approvalGroupMigrationService.exportBatch(resultantMigrationDTO, exportTracker, new ArrayList<>(approvalGroups), businessUnitList);
        return ListUtils.groupList(fmeApprovals, isReadableSetup ? FmeApprovals::getParentRecordBusinessUnitKey : FmeApprovals::getFmeType);
    }

    private Map<String, List<FmeTypeCaTypeRel>> getCaTypeRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                                List<String> fmeTypes, List<String> businessUnitList, boolean isReadableSetup) throws SQLException {
        List<FmeTypeCaTypeRel> caTypeRels = fmeTypeDAO.getFmeRelDataList(businessUnitList, fmeTypes, "fmeType", FmeTypeCaTypeRel.class);
        caTypeMigrationService.exportBatch(
                resultantMigrationDTO,
                exportTracker,
                caTypeRels.stream().map(FmeTypeCaTypeRel::getCaType).collect(Collectors.toSet()),
                businessUnitList,
                isReadableSetup
        );
        return ListUtils.groupList(caTypeRels, isReadableSetup ? FmeTypeCaTypeRel::getParentRecordBusinessUnitKey : FmeTypeCaTypeRel::getFmeType);
    }

    private Map<String, List<FmeTypeRptTypeRel>> getReportTypeRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                                     List<String> fmeTypes, List<String> businessUnitList, boolean isReadableSetup) {
        List<FmeTypeRptTypeRel> reportTypeRels = fmeTypeDAO.getFmeRelDataList(businessUnitList, fmeTypes, "fmeType", FmeTypeRptTypeRel.class);
        fmeProcessReportMigrationService.exportBatch(
                resultantMigrationDTO,
                exportTracker,
                reportTypeRels.stream().map(FmeTypeRptTypeRel::getFmeRptType).collect(Collectors.toSet()),
                businessUnitList
        );
        return ListUtils.groupList(reportTypeRels, isReadableSetup ? FmeTypeRptTypeRel::getParentRecordBusinessUnitKey : FmeTypeRptTypeRel::getFmeType);
    }

    private void addTemplateNames(FmeType fmeType, Set<String> templateNames) {
        templateNames.add(fmeType.getNotifiTempltEscalation());
        templateNames.add(fmeType.getNotifiTempltReassigned());
        templateNames.add(fmeType.getNotifiTempltTaskCompleted());
        templateNames.add(fmeType.getNotifiTempltWarnUser());
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getFmeTypeList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<FmeTypeMigrationDTO> typeList = resultantMigrationDTO.getFmeTypeList();
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                List<String> types = typeList.stream().map(FmeTypeMigrationDTO::getFmeType).map(FmeType::getType).collect(Collectors.toList());
                Map<String, RecordIdentityInfo> pkMap = fmeTypeDAO.getFmeTypeIdentityInfo(types, businessUnitList);
                Map<String, RecordIdentityInfo> typeRevMap = fmeTypeDAO.getFmeTypeHistIdentityInfo(types, businessUnitList);
                importChildEntityRecords(importTracker, resultantMigrationDTO);

                for (FmeTypeMigrationDTO fmeTypeMigrationDTO : typeList) {
                    importSingleType(importTracker, resultantMigrationDTO, fmeTypeMigrationDTO, currentDate, pkMap, typeRevMap);
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private void importChildEntityRecords(ImportTracker importTracker, ResultantMigrationDTO migrationDTO) {
        try {
            caTypeMigrationService.importBatch(importTracker, migrationDTO);
            fmeProcessReportMigrationService.importBatch(importTracker, migrationDTO);
            approvalGroupMigrationService.importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            notificationTemplateMigrationService.importAllNotificationTemplates(migrationDTO, importTracker, importTracker.getConfiguration().getBusinessUnitList());
        } catch (Exception ex) {
            importTracker.logDependencyException(recordType, ex);
        }
    }

    private void importSingleType(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, FmeTypeMigrationDTO fmeTypeMigrationDTO,
                                  Date currentDate, Map<String, RecordIdentityInfo> pkMap, Map<String, RecordIdentityInfo> typeRevMap) {
        importTracker.logProcessing(recordType, fmeTypeMigrationDTO.getFmeType().getType());
        RecordAndStatus<FmeTypeMigrationDTO> recordAndStatus = getRecordAndStatus(
                importTracker.getRecordMapForImport().getFmeTypeMap(),
                getKey(fmeTypeMigrationDTO),
                fmeTypeMigrationDTO);

        RecordIdentityInfo pkInfo = pkMap.getOrDefault(fmeTypeMigrationDTO.getFmeType().getType(), null);
        RecordIdentityInfo revInfo = typeRevMap.getOrDefault(fmeTypeMigrationDTO.getFmeType().getType(), null);
        ImportTracker.OPERATION_TYPE operationType = getOperationType(pkInfo != null, importTracker);

        if (!isNull(operationType)) {
            try {
                importFmeTypeRecord(importTracker, fmeTypeMigrationDTO, currentDate, operationType, pkInfo, revInfo);
                importApprovalGroupRels(importTracker, fmeTypeMigrationDTO);
                importReportTypeRels(importTracker, fmeTypeMigrationDTO);
                importCaTypeRels(importTracker, fmeTypeMigrationDTO);
                importTracker.logProcessing(recordType + " " + ImportTracker.UI_CONFIGURATION_AND_DATA_SEGMENT, fmeTypeMigrationDTO.getFmeType().getType());
                customElementMigrationService.saveCustomElementRelRecordsAndUILayout(
                        resultantMigrationDTO,
                        fmeTypeMigrationDTO.getFmeType().getType(),
                        fmeTypeMigrationDTO.getFmeType().getFmeTypePk(),
                        fmeTypeMigrationDTO.getFmeType().getTypeRev(),
                        fmeTypeMigrationDTO.getFmeType().getTypeRev(),
                        fmeTypeMigrationDTO.getFmeType().getBusinessUnit(),
                        fmeTypeMigrationDTO.getFmeType().getDateModified(),
                        fmeTypeMigrationDTO.getgUiCustomRecords(),
                        fmeTypeMigrationDTO.getgUiRecordsToElementsList(),
                        fmeTypeMigrationDTO.getgUiLayoutList(),
                        importTracker
                );
                importTracker.logSaveSuccessful(recordType, getKey(fmeTypeMigrationDTO), operationType);
                recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
            } catch (Exception ex) {
                importTracker.logException(recordType, getKey(fmeTypeMigrationDTO), operationType, ex);
                recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
            }
        } else {
            importTracker.logDuplicate(recordType, getKey(fmeTypeMigrationDTO));
            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
        }
    }

    private void importFmeTypeRecord(ImportTracker importTracker, FmeTypeMigrationDTO fmeTypeMigrationDTO, Date currentDate,
                                     ImportTracker.OPERATION_TYPE operationType, RecordIdentityInfo pkInfo, RecordIdentityInfo revInfo) throws IOException {
        FmeType fmeType = fmeTypeMigrationDTO.getFmeType();
        String srcBusinessUnit = fmeType.getBusinessUnit();
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            fmeType.setFmeTypePk(pkInfo.getPk());
            fmeType.setBusinessUnit(pkInfo.getBusinessUnit());
        } else {
            fmeType.setFmeTypePk(0);
            fmeType.setBusinessUnit(userInfo.getBusinessUnit());
        }
        fmeType.setDateModified(currentDate);
        fmeType.setWhoModified(userInfo.getLoginId());
        fmeType.setTypeRev(isNull(revInfo) ? 1 : revInfo.getRevision() + 1);

        fmeType.setNotifiTempltEscalation(validateNotificationTemplate(fmeType.getNotifiTempltEscalation(), importTracker));
        fmeType.setNotifiTempltReassigned(validateNotificationTemplate(fmeType.getNotifiTempltReassigned(), importTracker));
        fmeType.setNotifiTempltTaskCompleted(validateNotificationTemplate(fmeType.getNotifiTempltTaskCompleted(), importTracker));
        fmeType.setNotifiTempltWarnUser(validateNotificationTemplate(fmeType.getNotifiTempltWarnUser(), importTracker));

        fmeType.setAttachmentGrp(attachmentMigrationService.importAttachmentGrp(importTracker, fmeType.getAttachmentGrp(), "FME", srcBusinessUnit, fmeType.getBusinessUnit()));
        fmeType.setCommentsMtsn(memoService.saveMemoHtml("FME", fmeType.getBusinessUnit(), fmeTypeMigrationDTO.getCommentsMtsnText(), 0L));

        fmeTypeDAO.saveOrUpdateFmeType(fmeType, operationType == ImportTracker.OPERATION_TYPE.INSERT);
    }

    private String validateNotificationTemplate(String template, ImportTracker tracker) {
        return validateImportedRecord(tracker.getRecordMapForImport().getNotificationTemplateMap(),
                NotificationTemplateMigrationService.getKey(template, "NC"), template);
    }

    public <T> void deleteFmeTypeRelations(List<String> businessUnitList, String fmeType, String typeField, Class<T> className, String label, ImportTracker tracker) {
        try {
            fmeTypeDAO.deleteFmeTypeRelations(businessUnitList, fmeType, typeField, className);
            tracker.logSaveSuccessful(makeExistingRelationLabel(label), null, ImportTracker.OPERATION_TYPE.DELETE, true);
        } catch (Exception ex) {
            tracker.logException(makeExistingRelationLabel(label), null, ImportTracker.OPERATION_TYPE.DELETE, ex);
        }
    }

    private void importApprovalGroupRels(ImportTracker importTracker, FmeTypeMigrationDTO fmeTypeMigrationDTO) {
        FmeType fmeType = fmeTypeMigrationDTO.getFmeType();
        deleteFmeTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), fmeType.getType(), "fmeType", FmeApprovals.class, approvalGroupRelation, importTracker);
        for (FmeApprovals rel : fmeTypeMigrationDTO.getFmeApprovalsList()) {
            try {
                RecordAndStatus<GApprGroups> recordAndStatus = importTracker.getRecordMapForImport().getApprovalGroupsMap().get(rel.getGroupId());
                if (isRecordStatusPassed(recordAndStatus)) {
                    rel.setFmeApprovalsPk(0);
                    rel.setDateModified(fmeType.getDateModified());
                    rel.setWhoModified(userInfo.getLoginId());
                    rel.setBusinessUnit(fmeType.getBusinessUnit());
                    rel.setOrigBusinessUnit(recordAndStatus.getRecord().getBusinessUnit());
                    fmeTypeDAO.saveOrUpdate(rel);
                    importTracker.logSaveSuccessful(approvalGroupRelation, rel.getGroupId(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(approvalGroupRelation, rel.getGroupId(), "Approval Group");
                }
            } catch (Exception ex) {
                importTracker.logException(approvalGroupRelation, rel.getGroupId(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }

    private void importReportTypeRels(ImportTracker importTracker, FmeTypeMigrationDTO fmeTypeMigrationDTO) {
        FmeType fmeType = fmeTypeMigrationDTO.getFmeType();
        deleteFmeTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), fmeType.getType(), "fmeType", FmeTypeRptTypeRel.class, reportTypeRelation, importTracker);
        for (FmeTypeRptTypeRel rel : fmeTypeMigrationDTO.getFmeTypeRptTypeRelList()) {
            try {
                if (importedRecordPassed(importTracker.getRecordMapForImport().getFmeProcessReportMap(), rel.getFmeRptType())) {
                    rel.setFmeTypeRptTypeRelPk(0);
                    rel.setDateModified(fmeType.getDateModified());
                    rel.setWhoModified(userInfo.getLoginId());
                    rel.setBusinessUnit(fmeType.getBusinessUnit());
                    fmeTypeDAO.saveOrUpdate(rel);
                    importTracker.logSaveSuccessful(reportTypeRelation, rel.getFmeRptType(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(reportTypeRelation, rel.getFmeRptType(), "FME Report Type");
                }
            } catch (Exception ex) {
                importTracker.logException(reportTypeRelation, rel.getFmeRptType(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }

    private void importCaTypeRels(ImportTracker importTracker, FmeTypeMigrationDTO fmeTypeMigrationDTO) {
        FmeType fmeType = fmeTypeMigrationDTO.getFmeType();
        deleteFmeTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), fmeType.getType(), "fmeType", FmeTypeCaTypeRel.class, caTypeRelation, importTracker);
        for (FmeTypeCaTypeRel rel : fmeTypeMigrationDTO.getFmeTypeCaTypeRelList()) {
            try {
                if (importedRecordPassed(importTracker.getRecordMapForImport().getCaTypeMap(), rel.getCaType())) {
                    rel.setFmeTypeCaTypeRelPk(0);
                    rel.setDateModified(fmeType.getDateModified());
                    rel.setWhoModified(userInfo.getLoginId());
                    rel.setBusinessUnit(fmeType.getBusinessUnit());
                    fmeTypeDAO.saveOrUpdate(rel);
                    importTracker.logSaveSuccessful(caTypeRelation, rel.getCaType(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(caTypeRelation, rel.getCaType(), "CA Type");
                }
            } catch (Exception ex) {
                importTracker.logException(caTypeRelation, rel.getCaType(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }
}
