// LINT_TAG DE728C54206244368EC33356C2F69D9D3A849E77D1C95D6A2AD43ECA4A45DA1A
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.DMCategoryDAO;
import com.tiptech.tipqadatamodel.dao.DMTypeDAO;
import com.tiptech.tipqadatamodel.domain.DmType;
import com.tiptech.tipqadatamodel.domain.DmTypeExt;
import com.tiptech.tipqadatamodel.domain.DmTypeToAprovals;
import com.tiptech.tipqadatamodel.domain.DmTypeToCatRel;
import com.tiptech.tipqadatamodel.dto.RecordIdentityInfo;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.migration.DmTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.BusinessUnitService;
import com.tiptech.tipqaservices.service.DMDocumentService;
import com.tiptech.tipqaservices.service.MemoService;
import com.tiptech.tipqaservices.service.UtilService;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@Service(value = "DmTypeMigrationService")
public class DmTypeMigrationService extends BaseMigrationService {
    final String recordType = "DM Type";
    final String dmTypeToCatRelation = "DM Type To Category Relation";
    final String dmTypeToApprRelation = "DM Type To Approval Relation";
    final String ImportExportKeyForList = "dmTypeList";
    final List<String> screensForUILayout = Arrays.asList(
            "dmParentDocument");
    @Autowired
    DMTypeDAO dmTypeDAO;

    @Autowired
    DMCategoryDAO dmCategoryDAO;

    @Autowired
    ApprovalGroupMigrationService approvalGroupMigrationService;

    @Autowired
    DmCategoryCodeMigrationService dmCategoryCodeMigrationService;

    @Autowired
    DmProcessReportMigrationService dmProcessReportMigrationService;

    @Autowired
    NotificationTemplateMigrationService notificationTemplateMigrationService;

    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    @Autowired
    CustomElementMigrationService customElementMigrationService;

    @Autowired
    DMDocumentService dmDocumentService;

    @Autowired
    MemoService memoService;

    @Autowired
    UtilService utilService;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    BusinessUnitService businessUnitService;

    private static String getKey(String dmType) {
        return dmType;
    }

    public static String getKey(DmTypeMigrationDTO dmType) {
        return getKey(dmType.getDmType().getDmTypeCode());
    }

    private String getRecordDetails(DmType type) {
        return type.getDmTypeCode();
    }

    private Set<String> filterOutExportedRecords(ExportTracker exportTracker, Set<String> types) {
        Set<String> filteredSet = new HashSet<>();
        if (types != null) {
            for (String type : types) {
                String key = getKey(type);
                if (!exportTracker.getDmTypeSet().contains(key)) {
                    filteredSet.add(type);
                }
            }
        }
        return filteredSet;
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                            Set<String> dmTypes, List<String> businessUnitList) throws SQLException {
        exportBatch(resultantMigrationDTO, exportTracker, dmTypes, businessUnitList, false);
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                            Set<String> dmTypes, List<String> businessUnitList, boolean isReadableSetup) throws SQLException {
        Set<String> filteredRecords = filterOutExportedRecords(exportTracker, dmTypes);
        if (!filteredRecords.isEmpty()) {
            try {
                exportTracker.getDmTypeSet().addAll(filteredRecords);
                List<String> typeList = new ArrayList<>(filteredRecords);
                List<DmType> dmTypeList = dmTypeDAO.getDMTypes(businessUnitList, typeList, true);
                Map<String, List<DmTypeToAprovals>> approvalRelation = getDmTypeToApprovalsByType(resultantMigrationDTO, exportTracker, typeList, businessUnitList, isReadableSetup);
                Map<String, List<DmTypeToCatRel>> categoryRelation = getDmTypeToCatByType(resultantMigrationDTO, exportTracker, typeList, businessUnitList, isReadableSetup);
                Set<String> notificationTemplates = new HashSet<>();
                Set<String> processReports = new HashSet<>();
                for (DmType dmTypeDb : dmTypeList) {
                    DmType dmType = new DmType();
                    BeanUtils.copyProperties(dmTypeDb, dmType);
                    if (dmType.getDmTypeExt() == null) {
                        DmTypeExt dmTypeExt = dmDocumentService.getDefaultDmTypeExt(dmType);
                        dmType.setDmTypeExt(dmTypeExt);
                    }
                    DmTypeMigrationDTO dmTypeMigrationDTO = new DmTypeMigrationDTO();
                    dmTypeMigrationDTO.setDmType(dmType);
                    if (dmType.getCommentsMtsn() != null) {
                        dmTypeMigrationDTO.setDmTypeCommentText(getMemoText(dmType.getCommentsMtsn(), dmType.getBusinessUnit()));
                    }
                    if(!isReadableSetup) {
                        attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, dmType.getAttachmentGrp(), "DM", dmType.getBusinessUnit());
                        addNotificationTemplatesForType(dmType, notificationTemplates);
                    }

                    if (!StringHelper.isNullorEmpty(dmType.getRptHeader())) {
                        processReports.add(dmType.getRptHeader());
                    }

                    String mapKey = isReadableSetup ? dmType.getRecordBusinessUnitKey() : dmType.getDmTypeCode();
                    dmTypeMigrationDTO.setDmTypeToAprovalsList(approvalRelation.getOrDefault(mapKey, new ArrayList<>()));
                    dmTypeMigrationDTO.setDmTypeToCatRelList(categoryRelation.getOrDefault(mapKey, new ArrayList<>()));

                    if(!isReadableSetup) {
                        customElementMigrationService.populateUiLayoutInMigrationDTO(resultantMigrationDTO, exportTracker, dmTypeMigrationDTO,
                                dmType.getDmTypeCode(), dmType.getDmTypePk(), 1, 1, "DM",
                                screensForUILayout, dmType.getBusinessUnit(), businessUnitList);
                    }

                    resultantMigrationDTO.getDmTypeList().add(dmTypeMigrationDTO);
                    exportTracker.logExportSuccess(recordType, getRecordDetails(dmType));
                }
                if(!isReadableSetup) {
                    notificationTemplateMigrationService.exportBatch(resultantMigrationDTO, exportTracker, notificationTemplates, "DM", businessUnitList);
                }
                dmProcessReportMigrationService.exportBatch(resultantMigrationDTO, exportTracker, new ArrayList<>(processReports), businessUnitList);

            } catch (Exception ex) {
                exportTracker.logExportFailureInBatch(recordType, filteredRecords, ex);
                throw ex;
            }
        }
    }

    private void addNotificationTemplatesForType(DmType dmType, Set<String> templateSet) {
        DmTypeExt ext = dmType.getDmTypeExt();
        if (ext != null) {
            if (!StringHelper.isNullorEmpty(ext.getNotiTempltEscalation())) {
                templateSet.add(ext.getNotiTempltEscalation());
            }
            if (!StringHelper.isNullorEmpty(ext.getNotiTempltReassigned())) {
                templateSet.add(ext.getNotiTempltReassigned());
            }
            if (!StringHelper.isNullorEmpty(ext.getNotiTempltWarnUser())) {
                templateSet.add(ext.getNotiTempltWarnUser());
            }
        }
    }

    private String getMemoText(Long mtsn, String businessUnit) {
        if (mtsn != null && mtsn > 0) {
            return memoService.getMemoText(new MemoRequestDTO("DM", "A", mtsn), businessUnit).getMemoHtml();
        }
        return null;
    }

    private Map<String, List<DmTypeToAprovals>> getDmTypeToApprovalsByType(ResultantMigrationDTO resultantMigrationDTO,
                                                                           ExportTracker exportTracker,
                                                                           List<String> typeList,
                                                                           List<String> businessUnitList,
                                                                           boolean isReadableSetup) {
        List<DmTypeToAprovals> relations = dmTypeDAO.getDmTypeApprovalList(businessUnitList, typeList);
        if (!relations.isEmpty()) {
            approvalGroupMigrationService.exportBatch(
                    resultantMigrationDTO,
                    exportTracker,
                    relations.stream().map(DmTypeToAprovals::getApprovalGroup).filter(TipUtils::isApprovalGroup).collect(Collectors.toList()),
                    businessUnitList
            );
        }
        return ListUtils.groupList(relations, isReadableSetup ? DmTypeToAprovals::getParentRecordBusinessUnitKey : DmTypeToAprovals::getDmTypeCode);
    }

    private Map<String, List<DmTypeToCatRel>> getDmTypeToCatByType(ResultantMigrationDTO resultantMigrationDTO,
                                                                   ExportTracker exportTracker,
                                                                   List<String> typeList,
                                                                   List<String> businessUnitList,
                                                                   boolean isReadableSetup) {
        List<DmTypeToCatRel> relations = dmCategoryDAO.getDmTypeToCateRelList(businessUnitList, typeList);
        if (!relations.isEmpty()) {
            dmCategoryCodeMigrationService.exportBatch(
                    resultantMigrationDTO,
                    exportTracker,
                    relations.stream().map(DmTypeToCatRel::getDmCategory).collect(Collectors.toList()),
                    businessUnitList
            );
        }
        return ListUtils.groupList(relations, isReadableSetup ? DmTypeToCatRel::getParentRecordBusinessUnitKey : DmTypeToCatRel::getDmTypeCode);
    }

    public void importAllDmType(ImportTracker tracker, ResultantMigrationDTO migrationDTO) {
        List<DmTypeMigrationDTO> recordList = migrationDTO.getDmTypeList();
        if (!tracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && recordList != null
                && !recordList.isEmpty()) {
            tracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                importRecordInBatch(tracker, migrationDTO, recordList);
            } catch (Exception ex) {
                tracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private void importRecordInBatch(ImportTracker importTracker,
                                     ResultantMigrationDTO migrationDTO,
                                     List<DmTypeMigrationDTO> typeList) {
        List<String> types = typeList.stream().map(DmTypeMigrationDTO::getDmType).map(DmType::getDmTypeCode).collect(Collectors.toList());
        Map<String, RecordIdentityInfo> pkMap = dmTypeDAO.getDmTypeIdentityInfo(importTracker.getConfiguration().getBusinessUnitList(), types);
        Map<String, RecordIdentityInfo> typeRevAndBuMap = dmTypeDAO.getDmTypeHistIdentityInfo(importTracker.getConfiguration().getBusinessUnitList(), types);
        importChildEntityRecords(importTracker, migrationDTO);
        for (DmTypeMigrationDTO dmTypeMigrationDTO : typeList) {
            importSingleDmType(importTracker, migrationDTO, dmTypeMigrationDTO, pkMap, typeRevAndBuMap);
        }
    }

    private void importChildEntityRecords(ImportTracker importTracker, ResultantMigrationDTO migrationDTO) {
        try {
            notificationTemplateMigrationService.importAllNotificationTemplates(migrationDTO, importTracker, importTracker.getConfiguration().getBusinessUnitList());
            dmProcessReportMigrationService.importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            approvalGroupMigrationService.importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            dmCategoryCodeMigrationService.importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
        } catch (Exception ex) {
            importTracker.logDependencyException(recordType, ex);
        }
    }

    private void importSingleDmType(ImportTracker importTracker,
                                    ResultantMigrationDTO resultantMigrationDTO,
                                    DmTypeMigrationDTO dmTypeMigrationDTO,
                                    Map<String, RecordIdentityInfo> pkMap,
                                    Map<String, RecordIdentityInfo> typeRevAndBuMap) {
        DmType dmType = dmTypeMigrationDTO.getDmType();
        RecordAndStatus recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getDmTypeMap(), getKey(dmTypeMigrationDTO), dmTypeMigrationDTO);
        RecordIdentityInfo pkInfo = pkMap.getOrDefault(dmType.getDmTypeCode(), null);
        ImportTracker.OPERATION_TYPE operationType = getOperationType(pkInfo != null && pkInfo.getPk() > 0, importTracker);
        RecordIdentityInfo revInfo = typeRevAndBuMap.getOrDefault(dmType.getDmTypeCode(), null);
        try {
            importTracker.logProcessing(recordType, getRecordDetails(dmTypeMigrationDTO.getDmType()));
            if (operationType == null) {
                recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                importTracker.logDuplicate(recordType, getRecordDetails(dmTypeMigrationDTO.getDmType()));
            } else {
                importDmTypeMainRecord(dmTypeMigrationDTO, pkInfo, revInfo, importTracker, operationType);
                recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                importDmTypeRelations(importTracker, dmTypeMigrationDTO, dmTypeMigrationDTO.getDmType(), operationType);
                importTracker.logProcessing(recordType + " " + ImportTracker.UI_CONFIGURATION_AND_DATA_SEGMENT, getRecordDetails(dmTypeMigrationDTO.getDmType()));
                customElementMigrationService.saveCustomElementRelRecordsAndUILayout(
                        resultantMigrationDTO,
                        dmType.getDmTypeCode(),
                        dmType.getDmTypePk(),
                        1,
                        1,
                        dmType.getBusinessUnit(),
                        dmType.getRevisionDate(),
                        dmTypeMigrationDTO.getgUiCustomRecords(),
                        dmTypeMigrationDTO.getgUiRecordsToElementsList(),
                        dmTypeMigrationDTO.getgUiLayoutList(),
                        importTracker);
                importTracker.logSaveSuccessful(recordType, getRecordDetails(dmTypeMigrationDTO.getDmType()), operationType);
            }
        } catch (Throwable ex) {
            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
            importTracker.logException(recordType, getRecordDetails(dmTypeMigrationDTO.getDmType()), operationType, ex);
        }
    }

    private void importDmTypeMainRecord(DmTypeMigrationDTO dmTypeMigrationDTO, RecordIdentityInfo pkInfo, RecordIdentityInfo revInfo,
                                        ImportTracker importTracker, ImportTracker.OPERATION_TYPE operationType) throws Throwable {
        DmType dmType = dmTypeMigrationDTO.getDmType();
        String srcBusinessUnit = dmType.getBusinessUnit();
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE && pkInfo != null) {
            dmType.setDmTypePk(pkInfo.getPk());
        } else {
            dmType.setDmTypePk(0);
        }
        String businessUnit = importTracker.getConfiguration().getBusinessUnit();
        long revision = 1;
        if (revInfo != null) {
            revision = revInfo.getRevision() + 1;
            businessUnit = revInfo.getBusinessUnit();
        }

        dmType.setRevision(revision);
        dmType.setBusinessUnit(businessUnit);
        DmTypeExt ext = dmType.getDmTypeExt();
        if (ext != null) {
            ext.setDmType(dmType);
            if (pkInfo != null) {
                ext.setDmTypePk(pkInfo.getExtPk());
            } else {
                ext.setDmTypePk(0);
            }
            ext.setBusinessUnit(dmType.getBusinessUnit());
            ext.setNotiTempltEscalation(validateNotificationTemplate(ext.getNotiTempltEscalation(), importTracker));
            ext.setNotiTempltReassigned(validateNotificationTemplate(ext.getNotiTempltReassigned(), importTracker));
            ext.setNotiTempltWarnUser(validateNotificationTemplate(ext.getNotiTempltWarnUser(), importTracker));
        }
        dmType.setRevisionDate(dateUtils.getCurrentUTCDate());
        dmType.setRevisedBy(utilService.getCurrentLoginId());
        dmType.setRptHeader(validateImportedRecord(importTracker.getRecordMapForImport().getDmProcessReportMap(),
                dmType.getRptHeader(), dmType.getRptHeader()));
        dmType.setCommentsMtsn(saveMemoHtml(businessUnit, dmTypeMigrationDTO.getDmTypeCommentText()));
        dmType.setAttachmentGrp(attachmentMigrationService.importAttachmentGrp(importTracker, dmType.getAttachmentGrp(), "DM", srcBusinessUnit, dmType.getBusinessUnit()));
        dmType.setAutoAssignDocOwner(validateApprovalGroupOrLoginId(importTracker.getRecordMapForImport().getApprovalGroupsMap(), dmType.getAutoAssignDocOwner(), importTracker));
        
        // Duplicate validation for import to prevent duplicate DM Type names across MBU/CBU
        validateDuplicateDmTypeForImport(dmType);
        
        dmTypeDAO.saveOrUpdateDmType(dmType);
        importTracker.logSaveSuccessful(recordType, getRecordDetails(dmType), operationType);
    }

    private void importDmTypeRelations(ImportTracker tracker, DmTypeMigrationDTO dmTypeMigrationDTO, DmType importedDmType,
                                       ImportTracker.OPERATION_TYPE mainRecordOperationType) {
        try {
            importDmTypeToCatRelation(tracker, dmTypeMigrationDTO.getDmTypeToCatRelList(), importedDmType, mainRecordOperationType);
            importDmTypeToApprRelation(tracker, dmTypeMigrationDTO.getDmTypeToAprovalsList(), importedDmType, mainRecordOperationType);
        } catch (Throwable ex) {
            tracker.logException("DM type relations", null, ImportTracker.OPERATION_TYPE.PROCESS, ex);
        }
    }

    public <T> void deleteDmTypeRelations(List<String> businessUnitList, String dmType, String typeField, Class<T> className, String label, ImportTracker tracker) {
        try {
            dmTypeDAO.deleteDmTypeRelations(businessUnitList, dmType, typeField, className);
            tracker.logSaveSuccessful(makeExistingRelationLabel(label), null, ImportTracker.OPERATION_TYPE.DELETE, true);
        } catch (Exception ex) {
            tracker.logException(makeExistingRelationLabel(label), null, ImportTracker.OPERATION_TYPE.DELETE, ex);
        }
    }

    private void importDmTypeToCatRelation(ImportTracker tracker, List<DmTypeToCatRel> dmTypeToCatRelList,
                                           DmType importedDmType,
                                           ImportTracker.OPERATION_TYPE mainRecordOperationType) throws Throwable {
        if (mainRecordOperationType == ImportTracker.OPERATION_TYPE.OVERWRITE || importedDmType.getRevision() > 1) {
            deleteDmTypeRelations(tracker.getConfiguration().getBusinessUnitList(),
                    importedDmType.getDmTypeCode(), "dmTypeCode", DmTypeToCatRel.class, dmTypeToCatRelation, tracker);
        }
        for (DmTypeToCatRel rel : dmTypeToCatRelList) {
            try {
                if (validateImportedRecord(tracker.getRecordMapForImport().getDmCategoryMap(), rel.getDmCategory(), rel.getDmCategory()) != null) {
                    rel.setDmTypeToCatRelPk(0);
                    rel.setBusinessUnit(tracker.getConfiguration().getBusinessUnit());
                    dmTypeDAO.saveOrUpdateDmTypeToCatRel(rel);
                    tracker.logSaveSuccessful(dmTypeToCatRelation, rel.getDmCategory(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    tracker.logSkipRecord(dmTypeToCatRelation, rel.getDmCategory(), "DM Category");
                }
            } catch (Exception ex) {
                tracker.logException(dmTypeToCatRelation, rel.getDmCategory(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }

    private void importDmTypeToApprRelation(ImportTracker tracker, List<DmTypeToAprovals> dmTypeToApprovals,
                                            DmType importedDmType,
                                            ImportTracker.OPERATION_TYPE mainRecordOperationType) throws Throwable {
        if (mainRecordOperationType == ImportTracker.OPERATION_TYPE.OVERWRITE || importedDmType.getRevision() > 1) {
            deleteDmTypeRelations(tracker.getConfiguration().getBusinessUnitList(),
                    importedDmType.getDmTypeCode(), "dmTypeCode", DmTypeToAprovals.class, dmTypeToApprRelation, tracker);
        }
        for (DmTypeToAprovals rel : dmTypeToApprovals) {
            try {
                if (!TipUtils.isApprovalGroup(rel.getApprovalGroup()) || validateImportedRecord(tracker.getRecordMapForImport().getApprovalGroupsMap(), rel.getApprovalGroup(), rel.getApprovalGroup()) != null) {
                    rel.setDmTypeToAprovalsPk(0);
                    rel.setBusinessUnit(tracker.getConfiguration().getBusinessUnit());
                    dmTypeDAO.saveOrUpdateDmTypeToApprovals(rel);
                    tracker.logSaveSuccessful(dmTypeToApprRelation, rel.getApprovalGroup(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    tracker.logSkipRecord(dmTypeToApprRelation, rel.getApprovalGroup(), "Approval Group");
                }
            } catch (Exception ex) {
                tracker.logException(dmTypeToApprRelation, rel.getApprovalGroup(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }

    private String validateNotificationTemplate(String template, ImportTracker tracker) {
        return validateImportedRecord(tracker.getRecordMapForImport().getNotificationTemplateMap(),
                NotificationTemplateMigrationService.getKey(template, "DM"),
                template);
    }

    private long saveMemoHtml(String businessUnit, String htmlText) throws IOException {
        if (StringHelper.isNullorEmpty(htmlText)) {
            return 0;
        }
        return memoService.saveMemoHtml("DM", businessUnit, htmlText, 0L);
    }

    /**
     * Validates that a DM Type being imported doesn't create duplicate names across MBU/CBU business units.
     * This prevents the import functionality from bypassing the duplicate validation that exists in the normal save flow.
     */
     private void validateDuplicateDmTypeForImport(DmType dmType) throws Exception {
         List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(dmType.getBusinessUnit());
         // Check for existing DM Type with the same code across all related business units
         List<DmType> existingDmTypes = dmTypeDAO.getDmTypeDocumentList(businessUnits, dmType.getDmTypeCode(), null);
        
         if (!existingDmTypes.isEmpty()) {
             // Check if any existing DM Type is in a different business unit than the one being imported
             for (DmType existing : existingDmTypes) {
                 if (!existing.getBusinessUnit().equals(dmType.getBusinessUnit())) {
                     // Found duplicate name in a different business unit (MBU vs CBU)
                     String errorMessage = String.format(
                         "Cannot import DM Type '%s' - duplicate name exists in business unit '%s'. ",
                         dmType.getDmTypeCode(), existing.getBusinessUnit()
                     );
                     throw new Exception(errorMessage);
                 }
             }
         }
     }
}
