// LINT_TAG 3B97932642CFDE27273FC7794CF0232D7DAF3133232977F8176A82F9C1FBF59B
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.RskTypeDAO;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.RskApprovals;
import com.tiptech.tipqadatamodel.domain.RskType;
import com.tiptech.tipqadatamodel.domain.RskTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.RskTypePotAreaOfImpact;
import com.tiptech.tipqadatamodel.domain.RskTypeRptTypeRel;
import com.tiptech.tipqadatamodel.dto.RecordIdentityInfo;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.RskTypeMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.migration.ApprovalGroupMigrationService;
import com.tiptech.tipqaservices.service.migration.AttachmentMigrationService;
import com.tiptech.tipqaservices.service.migration.BaseMigrationService;

import com.tiptech.tipqaservices.service.migration.CaTypeMigrationService;
import com.tiptech.tipqaservices.service.migration.CustomElementMigrationService;
import com.tiptech.tipqaservices.service.migration.NotificationTemplateMigrationService;
import com.tiptech.tipqaservices.service.migration.RskAreaOfImpactMigrationService;
import com.tiptech.tipqaservices.service.migration.RskProcessReportMigrationService;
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


@Service(value = "RskTypeMigrationService")
public class RskTypeMigrationService extends BaseMigrationService {
    final String recordType = "RSK Type";
    final String approvalGroupRelation = "RSK Type to ApprovalGroup Relation";
    final String reportTypeRelation = "RSK Type to ReportType Relation";
    final String caTypeRelation = "RSK Type to CaType Relation";
    final String caTypePotAreaOfImpact = "RSK Type to Pot Area Of Impact Relation";
    final String ImportExportKeyForList = "rskTypeList";
    final List<String> screensForUILayout = Arrays.asList(
            "rskIdentification",
            "rskProcessing",
            "rskClosure");

    @Autowired
    RskTypeDAO rskTypeDAO;

    @Autowired
    ApprovalGroupMigrationService approvalGroupMigrationService;

    @Autowired
    CaTypeMigrationService caTypeMigrationService;

    @Autowired
    RskProcessReportMigrationService rskProcessReportMigrationService;

    @Autowired
    CustomElementMigrationService customElementMigrationService;

    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    @Autowired
    NotificationTemplateMigrationService notificationTemplateMigrationService;

    @Autowired
    RskAreaOfImpactMigrationService rskAreaOfImpactMigrationService;

    @Autowired
    MemoService memoService;

    @Autowired
    UserInfo userInfo;

    @Autowired
    DateUtils dateUtils;

    public static String getKey(RskTypeMigrationDTO dto) {
        return dto.getRskType().getType();
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                            Set<String> rskTypes, List<String> businessUnitList) throws SQLException {
        exportBatch(resultantMigrationDTO, exportTracker, rskTypes, businessUnitList, false);
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                            Set<String> rskTypes, List<String> businessUnitList, boolean isReadableSetup) throws SQLException {

        Set<String> newRskTypes = rskTypes.stream().filter(type -> !exportTracker.getRskTypeSet().contains(type)).collect(Collectors.toSet());
        if (!newRskTypes.isEmpty()) {
            try {
                List<String> newRskTypesList = new ArrayList<>(newRskTypes);
                List<RskType> rskTypeList = rskTypeDAO.getRskTypeList(newRskTypesList, businessUnitList);
                exportTracker.getRskTypeSet().addAll(newRskTypes);

                Set<String> templateNames = new HashSet<>();
                Map<String, List<RskApprovals>> approvalGroupRel = getApprovalGroupRelMap(resultantMigrationDTO, exportTracker, newRskTypesList, businessUnitList, isReadableSetup);
                Map<String, List<RskTypeCaTypeRel>> caTypeRel = getCaTypeRelMap(resultantMigrationDTO, exportTracker, newRskTypesList, businessUnitList, isReadableSetup);
                Map<String, List<RskTypeRptTypeRel>> reportTypeRel = getReportTypeRelMap(resultantMigrationDTO, exportTracker, newRskTypesList, businessUnitList, isReadableSetup);
                Map<String, List<RskTypePotAreaOfImpact>> areaOfImpactRel = getAreaOfImpactRelMap(resultantMigrationDTO, exportTracker, newRskTypesList, businessUnitList, isReadableSetup);

                for (RskType rskType : rskTypeList) {
                    addTemplateNames(rskType, templateNames);
                    RskTypeMigrationDTO dto = new RskTypeMigrationDTO();
                    dto.setRskType(rskType);

                    String mapKey = isReadableSetup ? rskType.getRecordBusinessUnitKey() : rskType.getType();

                    dto.setRskApprovalsList(approvalGroupRel.getOrDefault(mapKey, new ArrayList<>()));
                    dto.setRskTypeCaTypeRelList(caTypeRel.getOrDefault(mapKey, new ArrayList<>()));
                    dto.setRskTypeRptTypeRelList(reportTypeRel.getOrDefault(mapKey, new ArrayList<>()));
                    dto.setRskTypePotAreaOfImpactList(areaOfImpactRel.getOrDefault(mapKey, new ArrayList<>()));

                    if(!isReadableSetup) {
                        customElementMigrationService.populateUiLayoutInMigrationDTO(
                                resultantMigrationDTO,
                                exportTracker,
                                dto,
                                rskType.getType(),
                                rskType.getRskTypePk(),
                                rskType.getTypeRev(),
                                rskType.getTypeRev(),
                                "RSK",
                                screensForUILayout,
                                rskType.getBusinessUnit(),
                                businessUnitList
                        );
                    }

                    dto.setCommentsMtsnText(memoService.getMemoTextHtml(rskType.getCommentsMtsn(), "RSK", "A", rskType.getBusinessUnit()));

                    if(!isReadableSetup) {
                        attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, rskType.getAttachmentGrp(), "RSK", rskType.getBusinessUnit());
                    }

                    resultantMigrationDTO.getRskTypeList().add(dto);
                    newRskTypes.remove(rskType.getType());
                    exportTracker.logExportSuccess(recordType, rskType.getType());
                }

                if(!isReadableSetup) {
                    notificationTemplateMigrationService.exportBatch(resultantMigrationDTO, exportTracker, templateNames, "RSK", businessUnitList);
                }

                for (String type : newRskTypes) {
                    exportTracker.logNotFound(recordType, type);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailureInBatch(recordType, newRskTypes, ex);
                throw ex;
            }
        }
    }

    private Map<String, List<RskApprovals>> getApprovalGroupRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                                   List<String> rskTypes, List<String> businessUnitList, boolean isReadableSetup) {
        List<RskApprovals> rskApprovals = rskTypeDAO.getRskRelDataList(businessUnitList, rskTypes, "rskType", RskApprovals.class);
        Set<String> approvalGroups = rskApprovals.stream().map(RskApprovals::getGroupId).collect(Collectors.toSet());
        approvalGroupMigrationService.exportBatch(resultantMigrationDTO, exportTracker, new ArrayList<>(approvalGroups), businessUnitList);
        return ListUtils.groupList(rskApprovals, isReadableSetup ? RskApprovals::getParentRecordBusinessUnitKey : RskApprovals::getRskType);
    }

    private Map<String, List<RskTypeCaTypeRel>> getCaTypeRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                                List<String> rskTypes, List<String> businessUnitList, boolean isReadableSetup) throws SQLException {
        List<RskTypeCaTypeRel> caTypeRels = rskTypeDAO.getRskRelDataList(businessUnitList, rskTypes, "rskType", RskTypeCaTypeRel.class);
        caTypeMigrationService.exportBatch(
                resultantMigrationDTO,
                exportTracker,
                caTypeRels.stream().map(RskTypeCaTypeRel::getCaType).collect(Collectors.toSet()),
                businessUnitList,
                isReadableSetup
        );
        return ListUtils.groupList(caTypeRels, isReadableSetup ? RskTypeCaTypeRel::getParentRecordBusinessUnitKey
                 : RskTypeCaTypeRel::getRskType);
    }

    private Map<String, List<RskTypeRptTypeRel>> getReportTypeRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                                     List<String> rskTypes, List<String> businessUnitList, boolean isReadableSetup) {
        List<RskTypeRptTypeRel> reportTypeRels = rskTypeDAO.getRskRelDataList(businessUnitList, rskTypes, "rskType", RskTypeRptTypeRel.class);
        rskProcessReportMigrationService.exportBatch(
                resultantMigrationDTO,
                exportTracker,
                reportTypeRels.stream().map(RskTypeRptTypeRel::getReportSetupType).collect(Collectors.toSet()),
                businessUnitList
        );
        return ListUtils.groupList(reportTypeRels, isReadableSetup ? RskTypeRptTypeRel::getParentRecordBusinessUnitKey : RskTypeRptTypeRel::getRskType);
    }

    private Map<String, List<RskTypePotAreaOfImpact>> getAreaOfImpactRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                                     List<String> rskTypes, List<String> businessUnitList, boolean isReadableSetup) {
        List<RskTypePotAreaOfImpact> areaOfImpactList = rskTypeDAO.getRskRelDataList(businessUnitList, rskTypes, "rskType", RskTypePotAreaOfImpact.class);
        rskAreaOfImpactMigrationService.exportBatch(
                resultantMigrationDTO,
                exportTracker,
                areaOfImpactList.stream().map(RskTypePotAreaOfImpact::getPotentialAreasOfImpactName).collect(Collectors.toSet()),
                businessUnitList
        );
        return ListUtils.groupList(areaOfImpactList, isReadableSetup ? RskTypePotAreaOfImpact::getParentRecordBusinessUnitKey : RskTypePotAreaOfImpact::getRskType);
    }

    private void addTemplateNames(RskType rskType, Set<String> templateNames) {
        templateNames.add(rskType.getNotifiTempltEscalation());
        templateNames.add(rskType.getNotifiTempltReassigned());
        templateNames.add(rskType.getNotifiTempltTaskCompleted());
        templateNames.add(rskType.getNotifiTempltWarnUser());
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getRskTypeList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<RskTypeMigrationDTO> typeList = resultantMigrationDTO.getRskTypeList();
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                List<String> types = typeList.stream().map(RskTypeMigrationDTO::getRskType).map(RskType::getType).collect(Collectors.toList());
                Map<String, RecordIdentityInfo> pkMap = rskTypeDAO.getRskTypeIdentityInfo(types, businessUnitList);
                Map<String, RecordIdentityInfo> typeRevMap = rskTypeDAO.getRskTypeHistIdentityInfo(types, businessUnitList);
                importChildEntityRecords(importTracker, resultantMigrationDTO);

                for (RskTypeMigrationDTO rskTypeMigrationDTO : typeList) {
                    importSingleType(importTracker, resultantMigrationDTO, rskTypeMigrationDTO, currentDate, pkMap, typeRevMap);
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private void importChildEntityRecords(ImportTracker importTracker, ResultantMigrationDTO migrationDTO) {
        try {
            caTypeMigrationService.importBatch(importTracker, migrationDTO);
            rskProcessReportMigrationService.importBatch(importTracker, migrationDTO);
            approvalGroupMigrationService.importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            notificationTemplateMigrationService.importAllNotificationTemplates(migrationDTO, importTracker, importTracker.getConfiguration().getBusinessUnitList());
            rskAreaOfImpactMigrationService.importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
        } catch (Exception ex) {
            importTracker.logDependencyException(recordType, ex);
        }
    }

    private void importSingleType(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, RskTypeMigrationDTO rskTypeMigrationDTO,
                                  Date currentDate, Map<String, RecordIdentityInfo> pkMap, Map<String, RecordIdentityInfo> typeRevMap) {
        importTracker.logProcessing(recordType, rskTypeMigrationDTO.getRskType().getType());
        RecordAndStatus<RskTypeMigrationDTO> recordAndStatus = getRecordAndStatus(
                importTracker.getRecordMapForImport().getRskTypeMap(),
                getKey(rskTypeMigrationDTO),
                rskTypeMigrationDTO);

        RecordIdentityInfo pkInfo = pkMap.getOrDefault(rskTypeMigrationDTO.getRskType().getType(), null);
        RecordIdentityInfo revInfo = typeRevMap.getOrDefault(rskTypeMigrationDTO.getRskType().getType(), null);
        ImportTracker.OPERATION_TYPE operationType = getOperationType(pkInfo != null, importTracker);

        if (!isNull(operationType)) {
            try {
                importRskTypeRecord(importTracker, rskTypeMigrationDTO, currentDate, operationType, pkInfo, revInfo);
                importApprovalGroupRels(importTracker, rskTypeMigrationDTO);
                importReportTypeRels(importTracker, rskTypeMigrationDTO);
                importCaTypeRels(importTracker, rskTypeMigrationDTO);
                importRskPotAreaOfImpactRel(importTracker, rskTypeMigrationDTO);
                importTracker.logProcessing(recordType + " " + ImportTracker.UI_CONFIGURATION_AND_DATA_SEGMENT, rskTypeMigrationDTO.getRskType().getType());
                customElementMigrationService.saveCustomElementRelRecordsAndUILayout(
                        resultantMigrationDTO,
                        rskTypeMigrationDTO.getRskType().getType(),
                        rskTypeMigrationDTO.getRskType().getRskTypePk(),
                        rskTypeMigrationDTO.getRskType().getTypeRev(),
                        rskTypeMigrationDTO.getRskType().getTypeRev(),
                        rskTypeMigrationDTO.getRskType().getBusinessUnit(),
                        rskTypeMigrationDTO.getRskType().getDateModified(),
                        rskTypeMigrationDTO.getgUiCustomRecords(),
                        rskTypeMigrationDTO.getgUiRecordsToElementsList(),
                        rskTypeMigrationDTO.getgUiLayoutList(),
                        importTracker
                );
                importTracker.logSaveSuccessful(recordType, getKey(rskTypeMigrationDTO), operationType);
                recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
            } catch (Exception ex) {
                importTracker.logException(recordType, getKey(rskTypeMigrationDTO), operationType, ex);
                recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
            }
        } else {
            importTracker.logDuplicate(recordType, getKey(rskTypeMigrationDTO));
            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
        }
    }

    private void importRskTypeRecord(ImportTracker importTracker, RskTypeMigrationDTO rskTypeMigrationDTO, Date currentDate,
                                     ImportTracker.OPERATION_TYPE operationType, RecordIdentityInfo pkInfo, RecordIdentityInfo revInfo) throws IOException {
        RskType rskType = rskTypeMigrationDTO.getRskType();
        String srcBusinessUnit = rskType.getBusinessUnit();
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            rskType.setRskTypePk(pkInfo.getPk());
            rskType.setBusinessUnit(pkInfo.getBusinessUnit());
        } else {
            rskType.setRskTypePk(0);
            rskType.setBusinessUnit(userInfo.getBusinessUnit());
        }
        rskType.setDateModified(currentDate);
        rskType.setWhoModified(userInfo.getLoginId());
        rskType.setTypeRev(isNull(revInfo) ? 1 : revInfo.getRevision() + 1);

        rskType.setNotifiTempltEscalation(validateNotificationTemplate(rskType.getNotifiTempltEscalation(), importTracker));
        rskType.setNotifiTempltReassigned(validateNotificationTemplate(rskType.getNotifiTempltReassigned(), importTracker));
        rskType.setNotifiTempltTaskCompleted(validateNotificationTemplate(rskType.getNotifiTempltTaskCompleted(), importTracker));
        rskType.setNotifiTempltWarnUser(validateNotificationTemplate(rskType.getNotifiTempltWarnUser(), importTracker));

        rskType.setAttachmentGrp(attachmentMigrationService.importAttachmentGrp(importTracker, rskType.getAttachmentGrp(), "RSK", srcBusinessUnit, rskType.getBusinessUnit()));
        rskType.setCommentsMtsn(memoService.saveMemoHtml("RSK", rskType.getBusinessUnit(), rskTypeMigrationDTO.getCommentsMtsnText(), 0L));

        rskTypeDAO.saveOrUpdateRskType(rskType, operationType == ImportTracker.OPERATION_TYPE.INSERT);
    }

    private String validateNotificationTemplate(String template, ImportTracker tracker) {
        return validateImportedRecord(tracker.getRecordMapForImport().getNotificationTemplateMap(),
                NotificationTemplateMigrationService.getKey(template, "NC"), template);
    }

    public <T> void deleteRskTypeRelations(List<String> businessUnitList, String rskType, String typeField, Class<T> className, String label, ImportTracker tracker) {
        try {
            rskTypeDAO.deleteRskTypeRelations(businessUnitList, rskType, typeField, className);
            tracker.logSaveSuccessful(makeExistingRelationLabel(label), null, ImportTracker.OPERATION_TYPE.DELETE, true);
        } catch (Exception ex) {
            tracker.logException(makeExistingRelationLabel(label), null, ImportTracker.OPERATION_TYPE.DELETE, ex);
        }
    }

    private void importApprovalGroupRels(ImportTracker importTracker, RskTypeMigrationDTO rskTypeMigrationDTO) {
        RskType rskType = rskTypeMigrationDTO.getRskType();
        deleteRskTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), rskType.getType(), "rskType", RskApprovals.class, approvalGroupRelation, importTracker);
        for (RskApprovals rel : rskTypeMigrationDTO.getRskApprovalsList()) {
            try {
                RecordAndStatus<GApprGroups> recordAndStatus = importTracker.getRecordMapForImport().getApprovalGroupsMap().get(rel.getGroupId());
                if (isRecordStatusPassed(recordAndStatus)) {
                    rel.setRskApprovalsPk(0);
                    rel.setDateModified(rskType.getDateModified());
                    rel.setWhoModified(userInfo.getLoginId());
                    rel.setBusinessUnit(rskType.getBusinessUnit());
                    rel.setOrigBusinessUnit(recordAndStatus.getRecord().getBusinessUnit());
                    rskTypeDAO.saveOrUpdate(rel);
                    importTracker.logSaveSuccessful(approvalGroupRelation, rel.getGroupId(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(approvalGroupRelation, rel.getGroupId(), "Approval Group");
                }
            } catch (Exception ex) {
                importTracker.logException(approvalGroupRelation, rel.getGroupId(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }

    private void importReportTypeRels(ImportTracker importTracker, RskTypeMigrationDTO rskTypeMigrationDTO) {
        RskType rskType = rskTypeMigrationDTO.getRskType();
        deleteRskTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), rskType.getType(), "rskType", RskTypeRptTypeRel.class, reportTypeRelation, importTracker);
        for (RskTypeRptTypeRel rel : rskTypeMigrationDTO.getRskTypeRptTypeRelList()) {
            try {
                if (importedRecordPassed(importTracker.getRecordMapForImport().getRskProcessReportMap(), rel.getReportSetupType())) {
                    rel.setRskTypeRptTypeRelPk(0);
                    rel.setDateRevised(rskType.getDateModified());
                    rel.setRevisedBy(userInfo.getLoginId());
                    rel.setBusinessUnit(rskType.getBusinessUnit());
                    rskTypeDAO.saveOrUpdate(rel);
                    importTracker.logSaveSuccessful(reportTypeRelation, rel.getReportSetupType(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(reportTypeRelation, rel.getReportSetupType(), "RSK Report Type");
                }
            } catch (Exception ex) {
                importTracker.logException(reportTypeRelation, rel.getReportSetupType(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }

    private void importCaTypeRels(ImportTracker importTracker, RskTypeMigrationDTO rskTypeMigrationDTO) {
        RskType rskType = rskTypeMigrationDTO.getRskType();
        deleteRskTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), rskType.getType(), "rskType", RskTypeCaTypeRel.class, caTypeRelation, importTracker);
        for (RskTypeCaTypeRel rel : rskTypeMigrationDTO.getRskTypeCaTypeRelList()) {
            try {
                if (importedRecordPassed(importTracker.getRecordMapForImport().getCaTypeMap(), rel.getCaType())) {
                    rel.setRskTypeCaTypeRelPk(0);
                    rel.setDateRevised(rskType.getDateModified());
                    rel.setRevisedBy(userInfo.getLoginId());
                    rel.setBusinessUnit(rskType.getBusinessUnit());
                    rskTypeDAO.saveOrUpdate(rel);
                    importTracker.logSaveSuccessful(caTypeRelation, rel.getCaType(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(caTypeRelation, rel.getCaType(), "CA Type");
                }
            } catch (Exception ex) {
                importTracker.logException(caTypeRelation, rel.getCaType(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }

    private void importRskPotAreaOfImpactRel(ImportTracker importTracker, RskTypeMigrationDTO rskTypeMigrationDTO) {
        RskType rskType = rskTypeMigrationDTO.getRskType();
        deleteRskTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), rskType.getType(), "rskType", RskTypePotAreaOfImpact.class, caTypePotAreaOfImpact, importTracker);
        for (RskTypePotAreaOfImpact rel : rskTypeMigrationDTO.getRskTypePotAreaOfImpactList()) {
            try {
                if (importedRecordPassed(importTracker.getRecordMapForImport().getRskPotAreaOfImpactMap(), rel.getPotentialAreasOfImpactName())) {
                    rel.setRskTypePotAreaOfImpactPk(0);
                    rel.setBusinessUnit(rskType.getBusinessUnit());
                    rskTypeDAO.saveOrUpdate(rel);
                    importTracker.logSaveSuccessful(caTypePotAreaOfImpact, rel.getPotentialAreasOfImpactName(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(caTypePotAreaOfImpact, rel.getPotentialAreasOfImpactName(), "PotAreasOfImpact");
                }
            } catch (Exception ex) {
                importTracker.logException(caTypePotAreaOfImpact, rel.getPotentialAreasOfImpactName(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }
}

