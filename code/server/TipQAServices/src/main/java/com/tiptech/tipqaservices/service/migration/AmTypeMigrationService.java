// LINT_TAG 255B42A994529B079EB9205E1C0DCB90425E3749D63796F706581E2D63F2359A
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.AuditDAO;
import com.tiptech.tipqadatamodel.dao.ZGlobalIdDAO;
import com.tiptech.tipqadatamodel.domain.AmType;
import com.tiptech.tipqadatamodel.domain.AmTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.AmTypeExt;
import com.tiptech.tipqadatamodel.dto.RecordIdentityInfo;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqaservices.dto.migration.AmTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.MemoService;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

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

@Service(value = "AmTypeMigrationService")
public class AmTypeMigrationService extends BaseMigrationService {
    final String recordType = "AM Type";
    final String ImportExportKeyForList = "amTypeList";
    final List<String> screensForUILayout = Arrays.asList(
            "auditIdentification",
            "auditResult");

    @Autowired
    AuditDAO auditDAO;

    @Autowired
    CaTypeMigrationService caTypeMigrationService;

    @Autowired
    SupplierStatusMigrationService supplierStatusMigrationService;

    @Autowired
    CustomElementMigrationService customElementMigrationService;

    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    @Autowired
    NotificationTemplateMigrationService notificationTemplateMigrationService;

    @Autowired
    ZGlobalIdDAO zGlobalIdDAO;

    @Autowired
    MemoService memoService;

    @Autowired
    UserInfo userInfo;

    @Autowired
    DateUtils dateUtils;

    public static String getKey(AmTypeMigrationDTO amTypeMigrationDTO) {
        return amTypeMigrationDTO.getAmType().getAuditTypeCode();
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                            Set<String> amTypes, List<String> businessUnitList) throws SQLException {
        exportBatch(resultantMigrationDTO, exportTracker, amTypes, businessUnitList, false);
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                            Set<String> amTypes, List<String> businessUnitList, boolean isReadableSetup) throws SQLException {
        Set<String> newAmTypes = amTypes.stream().filter(type -> !exportTracker.getAmTypeSet().contains(type) && !isNull(type)).collect(Collectors.toSet());
        if (!newAmTypes.isEmpty()) {
            try {
                List<String> newAmTypesList = new ArrayList<>(newAmTypes);
                exportTracker.getAmTypeSet().addAll(newAmTypesList);

                List<AmType> amTypeList = auditDAO.getAmTypeList(newAmTypesList, businessUnitList, "A");
                mapSupplierStatusAndExport(resultantMigrationDTO, exportTracker, amTypeList, businessUnitList);
                mapNotifcationTempltAndExport(resultantMigrationDTO, exportTracker, amTypeList, businessUnitList);
                Map<String, List<AmTypeCaTypeRel>> amTypeToCaTypeRelations = getCaTypeRelationsMap(resultantMigrationDTO, exportTracker, newAmTypesList, businessUnitList, isReadableSetup);

                for (AmType amType : amTypeList) {
                    AmTypeMigrationDTO amTypeMigrationDTO = new AmTypeMigrationDTO();
                    amTypeMigrationDTO.setAmType(amType);

                    String mapKey = isReadableSetup ? amType.getRecordBusinessUnitKey() : amType.getAuditTypeCode();
                    amTypeMigrationDTO.setAmTypeCaTypeRelList(amTypeToCaTypeRelations.getOrDefault(mapKey, new ArrayList<>()));

                    if(!isReadableSetup) {
                        customElementMigrationService.populateUiLayoutInMigrationDTO(
                                resultantMigrationDTO,
                                exportTracker,
                                amTypeMigrationDTO,
                                amType.getAuditTypeCode(),
                                amType.getAmTypeKey() == null ? 0 : amType.getAmTypeKey(),
                                amType.getTypeRev(),
                                amType.getTypeRev(),
                                "AM",
                                screensForUILayout,
                                amType.getBusinessUnit(),
                                businessUnitList);
                    }

                    if(!isReadableSetup) {
                        amTypeMigrationDTO.setCommentsMtsnText(memoService.getMemoTextHtml(amType.getCommentsMtsn(), "AM", "A", amType.getBusinessUnit()));
                        attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, amType.getAttachmentGrp(), "AM", amType.getBusinessUnit());
                    }

                    resultantMigrationDTO.getAmTypeList().add(amTypeMigrationDTO);
                    exportTracker.logExportSuccess(recordType, amType.getAuditTypeCode());
                    newAmTypes.remove(amType.getAuditTypeCode());
                }
                for (String type : newAmTypes) {
                    exportTracker.logNotFound(recordType, type);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailureInBatch(recordType, newAmTypes, ex);
                throw ex;
            }
        }
    }

    private void mapSupplierStatusAndExport(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                            List<AmType> amTypes, List<String> businessUnitList) {
        Set<String> supplierStatusSet = new HashSet<>();
        for (AmType amType : amTypes) {
            supplierStatusSet.add(amType.getVHiRating());
            supplierStatusSet.add(amType.getVLowRating());
        }
        supplierStatusMigrationService.exportBatch(resultantMigrationDTO, exportTracker, supplierStatusSet, businessUnitList);
    }

    private void mapNotifcationTempltAndExport(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                               List<AmType> amTypes, List<String> businessUnitList) {
        Set<String> notificationTemplts = new HashSet<>();
        for (AmType amType : amTypes) {
            notificationTemplts.add(amType.getAmTypeExt().getNotiTempltAssigned());
            notificationTemplts.add(amType.getAmTypeExt().getNotiTempltAudited());
            notificationTemplts.add(amType.getAmTypeExt().getNotiTempltEscalation());
            notificationTemplts.add(amType.getAmTypeExt().getNotiTempltWarnUser());
        }
        notificationTemplateMigrationService.exportBatch(resultantMigrationDTO, exportTracker, notificationTemplts, "AM", businessUnitList);
    }

    private Map<String, List<AmTypeCaTypeRel>> getCaTypeRelationsMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                                     List<String> amTypes, List<String> businessUnitList, boolean isReadableSetup) throws SQLException {
        List<AmTypeCaTypeRel> relations = auditDAO.getAmTypeToCaTypeList(amTypes, businessUnitList);
        Set<String> caTypes = relations.stream().map(AmTypeCaTypeRel::getCaType).collect(Collectors.toSet());
        caTypeMigrationService.exportBatch(resultantMigrationDTO, exportTracker, caTypes, businessUnitList);
        return ListUtils.groupList(relations, isReadableSetup ? AmTypeCaTypeRel::getParentRecordBusinessUnitKey : AmTypeCaTypeRel::getAmType);
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getAmTypeList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<AmTypeMigrationDTO> typeList = resultantMigrationDTO.getAmTypeList();
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                List<String> types = typeList.stream().map(AmTypeMigrationDTO::getAmType).map(AmType::getAuditTypeCode).collect(Collectors.toList());
                Map<String, AmType> existingAmTypeMap = ListUtils.listToMap(auditDAO.getAmTypeList(types, businessUnitList, "A"), AmType::getAuditTypeCode);
                Map<String, RecordIdentityInfo> histInfoMap = auditDAO.getAmTypeHistIdentityInfo(types, businessUnitList);
                importChildEntityRecords(importTracker, resultantMigrationDTO);
                for (AmTypeMigrationDTO amTypeMigrationDTO : typeList) {
                    importSingleType(importTracker, resultantMigrationDTO, amTypeMigrationDTO, currentDate, existingAmTypeMap, histInfoMap);
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private void importChildEntityRecords(ImportTracker importTracker, ResultantMigrationDTO migrationDTO) {
        try {
            caTypeMigrationService.importBatch(importTracker, migrationDTO);
            supplierStatusMigrationService.importBatch(importTracker, migrationDTO);
            notificationTemplateMigrationService.importAllNotificationTemplates(migrationDTO, importTracker, importTracker.getConfiguration().getBusinessUnitList());
        } catch (Exception ex) {
            importTracker.logDependencyException(recordType, ex);
        }
    }

    private void importSingleType(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, AmTypeMigrationDTO amTypeMigrationDTO,
                                  Date currentDate, Map<String, AmType> existingAmTypeMap, Map<String, RecordIdentityInfo> histInfoMap) {

        RecordAndStatus<AmTypeMigrationDTO> recordAndStatus = getRecordAndStatus(
                importTracker.getRecordMapForImport().getAmTypeMap(),
                getKey(amTypeMigrationDTO), amTypeMigrationDTO
        );

        AmType existingAmType = existingAmTypeMap.get(amTypeMigrationDTO.getAmType().getAuditTypeCode());
        RecordIdentityInfo histInfo = histInfoMap.get(amTypeMigrationDTO.getAmType().getAuditTypeCode());
        ImportTracker.OPERATION_TYPE operationType = getOperationType(!isNull(existingAmType) || !isNull(histInfo), importTracker);

        if (!isNull(operationType)) {
            try {
                importTracker.logProcessing(recordType, getKey(amTypeMigrationDTO));
                importAmTypeRecord(importTracker, amTypeMigrationDTO, currentDate, existingAmType, histInfo, operationType);
                importAmTypeToCaTypeRelations(importTracker, amTypeMigrationDTO);
                importTracker.logProcessing(recordType + " " + ImportTracker.UI_CONFIGURATION_AND_DATA_SEGMENT, getKey(amTypeMigrationDTO));
                customElementMigrationService.saveCustomElementRelRecordsAndUILayout(
                        resultantMigrationDTO,
                        amTypeMigrationDTO.getAmType().getAuditTypeCode(),
                        amTypeMigrationDTO.getAmType().getAmTypeKey(),
                        amTypeMigrationDTO.getAmType().getTypeRev(),
                        amTypeMigrationDTO.getAmType().getTypeRev(),
                        amTypeMigrationDTO.getAmType().getBusinessUnit(),
                        amTypeMigrationDTO.getAmType().getRevDate(),
                        amTypeMigrationDTO.getgUiCustomRecords(),
                        amTypeMigrationDTO.getgUiRecordsToElementsList(),
                        amTypeMigrationDTO.getgUiLayoutList(),
                        importTracker);
                recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                importTracker.logSaveSuccessful(recordType, getKey(amTypeMigrationDTO), operationType);
            } catch (Exception ex) {
                importTracker.logException(recordType, amTypeMigrationDTO.getAmType().getAuditTypeCode(), ex);
                recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
            }
        } else {
            importTracker.logDuplicate(recordType, amTypeMigrationDTO.getAmType().getAuditTypeCode());
            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
        }
    }

    private void importAmTypeRecord(ImportTracker importTracker, AmTypeMigrationDTO amTypeMigrationDTO, Date currentDate, AmType existingAmType,
                                    RecordIdentityInfo histInfo, ImportTracker.OPERATION_TYPE operationType) throws Exception {

        AmType amType = amTypeMigrationDTO.getAmType();
        String srcBusinessUnit = amType.getBusinessUnit();
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            if (!isNull(existingAmType)) {
                existingAmType.setRStatus("I");
                existingAmType.setRevDate(currentDate);
                existingAmType.setWhoModified(userInfo.getLoginId());
                auditDAO.saveOrUpdate(existingAmType);
            }
            amType.setAmTypeKey(histInfo.getTypeKey());
            amType.setTypeRev(histInfo.getRevision() + 1);
            amType.setBusinessUnit(histInfo.getBusinessUnit());
        } else {
            amType.setTypeRev(1);
            amType.setAmTypeKey(zGlobalIdDAO.getNextId("AM_TYPE_KEY"));
            amType.setBusinessUnit(userInfo.getBusinessUnit());
        }
        amType.setAmTypePk(0);
        amType.setRevDate(currentDate);
        amType.setWhoModified(userInfo.getLoginId());
        amType.setVHiRating(validateImportedRecord(importTracker.getRecordMapForImport().getSupplierStatusMap(), amType.getVHiRating(), amType.getVHiRating()));
        amType.setVLowRating(validateImportedRecord(importTracker.getRecordMapForImport().getSupplierStatusMap(), amType.getVLowRating(), amType.getVLowRating()));
        amType.setAttachmentGrp(attachmentMigrationService.importAttachmentGrp(importTracker, amType.getAttachmentGrp(), "AM", srcBusinessUnit, amType.getBusinessUnit()));
        amType.setCommentsMtsn(memoService.saveMemoHtml("AM", amType.getBusinessUnit(), amTypeMigrationDTO.getCommentsMtsnText(), 0L));

        AmTypeExt ext = amType.getAmTypeExt();
        if (!isNull(ext)) {
            ext.setAmType(amType);
            ext.setAmTypePk(0);
            ext.setTypeRev(amType.getTypeRev());
            ext.setBusinessUnit(amType.getBusinessUnit());
            ext.setNotiTempltEscalation(validateNotificationTemplate(ext.getNotiTempltEscalation(), importTracker));
            ext.setNotiTempltAssigned(validateNotificationTemplate(ext.getNotiTempltAssigned(), importTracker));
            ext.setNotiTempltAudited(validateNotificationTemplate(ext.getNotiTempltAudited(), importTracker));
            ext.setNotiTempltWarnUser(validateNotificationTemplate(ext.getNotiTempltWarnUser(), importTracker));
        }
        auditDAO.updateAmType(amType, true, false, null);
    }

    private String validateNotificationTemplate(String template, ImportTracker tracker) {
        return validateImportedRecord(tracker.getRecordMapForImport().getNotificationTemplateMap(),
                NotificationTemplateMigrationService.getKey(template, "AM"), template);
    }

    private String getRecordDetails(AmTypeCaTypeRel rel) {
        return "CA Type: " + rel.getCaType();
    }

    private void importAmTypeToCaTypeRelations(ImportTracker importTracker, AmTypeMigrationDTO amTypeMigrationDTO) {
        AmType amType = amTypeMigrationDTO.getAmType();
        String relationLabel = "AM type to CA type Relation";
        try {
            auditDAO.deleteAmTypeCaTypeRels(amType.getAuditTypeCode(), importTracker.getConfiguration().getBusinessUnitList());
            importTracker.logSaveSuccessful(makeExistingRelationLabel(relationLabel), null, ImportTracker.OPERATION_TYPE.DELETE, true);
        } catch (Exception ex) {
            importTracker.logException(makeExistingRelationLabel(relationLabel), null, ImportTracker.OPERATION_TYPE.DELETE, ex);
        }
        for (AmTypeCaTypeRel rel : amTypeMigrationDTO.getAmTypeCaTypeRelList()) {
            try {
                if (importedRecordPassed(importTracker.getRecordMapForImport().getCaTypeMap(), rel.getCaType())) {
                    rel.setAmTypeCaTypeRelPk(0);
                    rel.setBusinessUnit(amType.getBusinessUnit());
                    auditDAO.saveOrUpdate(rel);
                    importTracker.logSaveSuccessful(relationLabel, getRecordDetails(rel), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(relationLabel, getRecordDetails(rel), "CA type");
                }
            } catch (Exception ex) {
                importTracker.logException(relationLabel, getRecordDetails(rel), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }
}
