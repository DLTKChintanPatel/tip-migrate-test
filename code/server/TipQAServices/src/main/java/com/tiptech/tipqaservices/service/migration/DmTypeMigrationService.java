// LINT_TAG A8C42F2317D00D5DA22D3D55C57BCDCF059847B6E75601888315AFC2632B1D0E
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.DMCategoryDAO;
import com.tiptech.tipqadatamodel.dao.DMTypeDAO;
import com.tiptech.tipqadatamodel.domain.DmType;
import com.tiptech.tipqadatamodel.domain.DmTypeExt;
import com.tiptech.tipqadatamodel.domain.DmTypeToAprovals;
import com.tiptech.tipqadatamodel.domain.DmTypeToCatRel;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.RecordIdentityInfo;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.CustomElementsRelDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.migration.DmTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.CustomDataCaptureService;
import com.tiptech.tipqaservices.service.MemoService;
import com.tiptech.tipqaservices.service.UtilService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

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
    CustomDataCaptureService customDataCaptureService;

    @Autowired
    MemoService memoService;

    @Autowired
    UtilService utilService;

    @Autowired
    DateUtils dateUtils;

    private static String getKey(String dmType) {
        return dmType;
    }

    public static String getKey(DmTypeMigrationDTO dmType) {
        return getKey(dmType.getDmType().getDmTypeCode());
    }

    private String getRecordDetails(DmType type) {
        return type.getDmTypeCode();
    }

    private String getRecordDetails(DmTypeToCatRel dmTypeToCatRel) {
        return dmTypeToCatRel.getDmTypeCode() + ", " + dmTypeToCatRel.getDmCategory();
    }

    private String getRecordDetails(DmTypeToAprovals dmTypeToAprovals) {
        return dmTypeToAprovals.getDmTypeCode() + ", " + dmTypeToAprovals.getApprovalGroup();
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
                            Set<String> dmTypes, List<String> businessUnitList) {
        Set<String> filteredRecords = filterOutExportedRecords(exportTracker, dmTypes);
        if (!filteredRecords.isEmpty()) {
            try {
                exportTracker.getDmTypeSet().addAll(filteredRecords);
                List<String> typeList = new ArrayList<>(filteredRecords);
                List<DmType> dmTypeList = dmTypeDAO.getDMTypes(businessUnitList, typeList, true);
                Map<String, List<DmTypeToAprovals>> approvalRelation = getDmTypeToApprovalsByType(resultantMigrationDTO, exportTracker, typeList, businessUnitList);
                Map<String, List<DmTypeToCatRel>> categoryRelation = getDmTypeToCatByType(resultantMigrationDTO, exportTracker, typeList, businessUnitList);
                Set<String> notificationTemplates = new HashSet<>();
                Set<String> processReports = new HashSet<>();
                for (DmType dmType : dmTypeList) {
                    DmTypeMigrationDTO dmTypeMigrationDTO = new DmTypeMigrationDTO();
                    dmTypeMigrationDTO.setDmType(dmType);
                    dmTypeMigrationDTO.setDmTypeCommentText(getMemoText(dmType.getCommentsMtsn(), dmType.getBusinessUnit()));
                    attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, dmType.getAttachmentGrp(), "DM", dmType.getBusinessUnit());
                    addNotificationTemplatesForType(dmType, notificationTemplates);

                    if (!StringHelper.isNullorEmpty(dmType.getRptHeader())) {
                        processReports.add(dmType.getRptHeader());
                    }

                    dmTypeMigrationDTO.setDmTypeToAprovalsList(approvalRelation.getOrDefault(dmType.getDmTypeCode(), new ArrayList<>()));
                    dmTypeMigrationDTO.setDmTypeToCatRelList(categoryRelation.getOrDefault(dmType.getDmTypeCode(), new ArrayList<>()));

                    addDataSegmentsAndUILayout(resultantMigrationDTO, exportTracker, dmTypeMigrationDTO, dmType, businessUnitList);

                    resultantMigrationDTO.getDmTypeList().add(dmTypeMigrationDTO);
                }
                notificationTemplateMigrationService.exportBatch(resultantMigrationDTO, exportTracker, notificationTemplates, "DM", businessUnitList);
                dmProcessReportMigrationService.exportBatch(resultantMigrationDTO, exportTracker, new ArrayList<>(processReports), businessUnitList);

            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", filteredRecords), ex);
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

    private String getMemoText(long mtsn, String businessUnit) {
        if (mtsn > 0) {
            return memoService.getMemoText(new MemoRequestDTO("DM", "A", mtsn), businessUnit).getMemoHtml();
        }
        return null;
    }

    private Map<String, List<DmTypeToAprovals>> getDmTypeToApprovalsByType(ResultantMigrationDTO resultantMigrationDTO,
                                                                           ExportTracker exportTracker,
                                                                           List<String> typeList,
                                                                           List<String> businessUnitList) {
        List<DmTypeToAprovals> relations = dmTypeDAO.getDmTypeApprovalList(businessUnitList, typeList);
        if (!relations.isEmpty()) {
            approvalGroupMigrationService.exportBatch(
                    resultantMigrationDTO,
                    exportTracker,
                    relations.stream().map(DmTypeToAprovals::getApprovalGroup).filter(TipUtils::isApprovalGroup).collect(Collectors.toList()),
                    businessUnitList
            );
        }
        return ListUtils.groupList(relations, DmTypeToAprovals::getDmTypeCode);
    }

    private Map<String, List<DmTypeToCatRel>> getDmTypeToCatByType(ResultantMigrationDTO resultantMigrationDTO,
                                                                   ExportTracker exportTracker,
                                                                   List<String> typeList,
                                                                   List<String> businessUnitList) {
        List<DmTypeToCatRel> relations = dmCategoryDAO.getDmTypeToCateRelList(businessUnitList, typeList);
        if (!relations.isEmpty()) {
            dmCategoryCodeMigrationService.exportBatch(
                    resultantMigrationDTO,
                    exportTracker,
                    relations.stream().map(DmTypeToCatRel::getDmCategory).collect(Collectors.toList()),
                    businessUnitList
            );
        }
        return ListUtils.groupList(relations, DmTypeToCatRel::getDmTypeCode);
    }

    private void addDataSegmentsAndUILayout(ResultantMigrationDTO resultantMigrationDTO,
                                            ExportTracker exportTracker,
                                            DmTypeMigrationDTO dmTypeMigrationDTO,
                                            DmType dmType,
                                            List<String> businessUnitList) throws SQLException {

        CustomElementsRelDTO relation = customDataCaptureService.getCustomElementsRelData(
                dmType.getDmTypeCode(),
                dmType.getDmTypePk(),
                dmType.getRevision(),
                "DM",
                screensForUILayout,
                dmType.getBusinessUnit());

        if (!relation.getCustomElements().isEmpty() && "T".equals(exportTracker.getRequestParams().getExportDataSegments())) {
            Set<Long> elementPks = relation.getCustomElements().stream().map(CustomElementDTO::getGUiElementsPk).collect(Collectors.toSet());
            customElementMigrationService.exportBatch(resultantMigrationDTO, exportTracker, elementPks, "DM", businessUnitList);
            dmTypeMigrationDTO.setgUiCustomRecords(relation.getgUiCustomRecords());
            dmTypeMigrationDTO.setgUiRecordsToElementsList(relation.getgUiRecordsToElementsList());
        }
        if ("T".equals(exportTracker.getRequestParams().getIncludeUiConfig())) {
            dmTypeMigrationDTO.setgUiLayoutList(relation.getgUiLayoutList());
        }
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
                tracker.getMigrationLoggerService()
                        .error("Error occurred while processing DM types", ex);
            }
        }
    }

    private void importRecordInBatch(ImportTracker importTracker,
                                     ResultantMigrationDTO migrationDTO,
                                     List<DmTypeMigrationDTO> templateList) {
        List<String> types = templateList.stream().map(DmTypeMigrationDTO::getDmType).map(DmType::getDmTypeCode).collect(Collectors.toList());
        Map<String, RecordIdentityInfo> pkMap = dmTypeDAO.getDmTypeIdentityInfo(importTracker.getConfiguration().getBusinessUnitList(), types);
        Map<String, RecordIdentityInfo> typeRevAndBuMap = dmTypeDAO.getDmTypeHistIdentityInfo(importTracker.getConfiguration().getBusinessUnitList(), types);
        importChildEntityRecords(importTracker, migrationDTO);
        for (DmTypeMigrationDTO dmTypeMigrationDTO : templateList) {
            RecordAndStatus recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getDmTypeMap(), getKey(dmTypeMigrationDTO), dmTypeMigrationDTO);
            try {
                importSingleDmType(importTracker, dmTypeMigrationDTO, pkMap, typeRevAndBuMap);
//                importTracker.logSaveSuccessful(recordType, getRecordDetails(template), operationType);
            } catch (Exception ex) {

            }
        }
    }

    private void importChildEntityRecords(ImportTracker importTracker, ResultantMigrationDTO migrationDTO) {
        try {
            notificationTemplateMigrationService.importAllNotificationTemplates(migrationDTO, importTracker, importTracker.getConfiguration().getBusinessUnitList());
            dmProcessReportMigrationService.importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            approvalGroupMigrationService.importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            dmCategoryCodeMigrationService.importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
        } catch (Exception ex) {
            ex.printStackTrace();
        }
    }

    private void importSingleDmType(ImportTracker importTracker, DmTypeMigrationDTO dmTypeMigrationDTO,
                                    Map<String, RecordIdentityInfo> pkMap,
                                    Map<String, RecordIdentityInfo> typeRevAndBuMap) {
        DmType dmType = dmTypeMigrationDTO.getDmType();
        RecordAndStatus recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getDmTypeMap(), getKey(dmTypeMigrationDTO), dmTypeMigrationDTO);
        RecordIdentityInfo pkInfo = pkMap.getOrDefault(dmType.getDmTypeCode(), null);
        ImportTracker.OPERATION_TYPE operationType = getOperationType(pkInfo != null && pkInfo.getPk() > 0, importTracker);
        RecordIdentityInfo revInfo = typeRevAndBuMap.getOrDefault(dmType.getDmTypeCode(), null);
        try {
            if (operationType == null) {
                recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                importTracker.logDuplicate(recordType, getRecordDetails(dmTypeMigrationDTO.getDmType()));
            } else {
                importDmTypeMainRecord(dmTypeMigrationDTO, pkInfo, revInfo, importTracker, operationType);
                recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                importDmTypeRelations(importTracker, dmTypeMigrationDTO, dmTypeMigrationDTO.getDmType(), operationType);
                customElementMigrationService.saveCustomElementRelRecordsAndUILayout(
                        "DM",
                        dmType.getDmTypeCode(),
                        dmType.getDmTypePk(),
                        dmType.getRevision(),
                        dmType.getBusinessUnit(),
                        dmType.getRevisionDate(),
                        dmTypeMigrationDTO.getgUiCustomRecords(),
                        dmTypeMigrationDTO.getgUiRecordsToElementsList(),
                        dmTypeMigrationDTO.getgUiLayoutList(),
                        importTracker);
            }
        } catch (Throwable ex) {
            ex.printStackTrace();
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
            ext.setDmTypePk(dmType.getDmTypePk());
            ext.setBusinessUnit(dmType.getBusinessUnit());
            ext.setNotiTempltEscalation(validateNotificationTemplate(ext.getNotiTempltEscalation(), importTracker));
            ext.setNotiTempltReassigned(validateNotificationTemplate(ext.getNotiTempltReassigned(), importTracker));
            ext.setNotiTempltWarnUser(validateNotificationTemplate(ext.getNotiTempltWarnUser(), importTracker));
        }
        dmType.setRevisionDate(dateUtils.getCurrentDBDate());
        dmType.setRevisedBy(utilService.getCurrentLoginId());
        dmType.setRptHeader(validateImportedRecord(importTracker.getRecordMapForImport().getDmProcessReportMap(),
                dmType.getRptHeader(), dmType.getRptHeader()));
        if (!StringHelper.isNullorEmpty(dmTypeMigrationDTO.getDmTypeCommentText())) {
            memoService.saveMemoHtml("DM", businessUnit, dmTypeMigrationDTO.getDmTypeCommentText(), 0L);
        }
        dmType.setAttachmentGrp(attachmentMigrationService.importAttachmentGrp(importTracker, dmType.getAttachmentGrp(), "DM", srcBusinessUnit));
        dmTypeDAO.saveOrUpdateDmType(dmType);
        importTracker.logSaveSuccessful(recordType, getRecordDetails(dmType), operationType);
    }

    private void importDmTypeRelations(ImportTracker tracker, DmTypeMigrationDTO dmTypeMigrationDTO, DmType importedDmType,
                                       ImportTracker.OPERATION_TYPE mainRecordOperationType) {
        try {
            importDmTypeToCatRelation(tracker, dmTypeMigrationDTO.getDmTypeToCatRelList(), importedDmType, mainRecordOperationType);
            importDmTypeToApprRelation(tracker, dmTypeMigrationDTO.getDmTypeToAprovalsList(), importedDmType, mainRecordOperationType);
        } catch (Throwable ex) {
            ex.printStackTrace();
        }
    }

    private void importDmTypeToCatRelation(ImportTracker tracker, List<DmTypeToCatRel> dmTypeToCatRelList,
                                           DmType importedDmType,
                                           ImportTracker.OPERATION_TYPE mainRecordOperationType) throws Throwable {
        if(mainRecordOperationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            dmTypeDAO.deleteDmTypeRelations(tracker.getConfiguration().getBusinessUnitList(),
                    importedDmType.getDmTypeCode(), "dmTypeCode", DmTypeToCatRel.class);
        }
        for(DmTypeToCatRel rel: dmTypeToCatRelList) {
            if(validateImportedRecord(tracker.getRecordMapForImport().getDmCategoryMap(), rel.getDmCategory(), rel.getDmCategory()) != null) {
                rel.setDmTypeToCatRelPk(0);
                rel.setBusinessUnit(tracker.getConfiguration().getBusinessUnit());
                dmTypeDAO.saveOrUpdateDmTypeToCatRel(rel);
            }
        }
    }
    private void importDmTypeToApprRelation(ImportTracker tracker, List<DmTypeToAprovals> dmTypeToApprovals,
                                           DmType importedDmType,
                                           ImportTracker.OPERATION_TYPE mainRecordOperationType) throws Throwable {
        if(mainRecordOperationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            dmTypeDAO.deleteDmTypeRelations(tracker.getConfiguration().getBusinessUnitList(),
                    importedDmType.getDmTypeCode(), "dmTypeCode", DmTypeToAprovals.class);
        }
        for(DmTypeToAprovals rel: dmTypeToApprovals) {
            if(validateImportedRecord(tracker.getRecordMapForImport().getApprovalGroupsMap(), rel.getApprovalGroup(), rel.getApprovalGroup()) != null) {
                rel.setDmTypeToAprovalsPk(0);
                rel.setBusinessUnit(tracker.getConfiguration().getBusinessUnit());
                dmTypeDAO.saveOrUpdateDmTypeToApprovals(rel);
            }
        }
    }

    private String validateNotificationTemplate(String template, ImportTracker tracker) {
        return validateImportedRecord(tracker.getRecordMapForImport().getNotificationTemplateMap(),
                NotificationTemplateMigrationService.getKey(template, "DM"),
                template);
    }
}
