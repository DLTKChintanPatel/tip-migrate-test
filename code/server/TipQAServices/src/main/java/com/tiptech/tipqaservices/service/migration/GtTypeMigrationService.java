// LINT_TAG 9B2518D6BAE2D299CFEF5CA12BE33FD2685174F239CD245FD24187F6B5D6AED5
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GtTypeDOA;
import com.tiptech.tipqadatamodel.domain.GtType;
import com.tiptech.tipqadatamodel.domain.GtTypeExt;
import com.tiptech.tipqadatamodel.dto.RecordIdentityInfo;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.GtTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.GageAndToolService;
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

@Service(value = "GtTypeMigrationService")
public class GtTypeMigrationService extends BaseMigrationService {
    final String recordType = "GT Type";
    final String ImportExportKeyForList = "gtTypeList";
    final String moduleName = "GT";
    final List<String> screensForUILayout = Arrays.asList(
            "gtMasterCalibration",
            "gtMasterIdentification",
            "gtMasterPropertyRecord",
            "gtMasterToolStatus"
    );

    @Autowired
    NotificationTemplateMigrationService notificationTemplateMigrationService;

    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    @Autowired
    CustomElementMigrationService customElementMigrationService;

    @Autowired
    GtToolFamilyMigrationService gtToolFamilyMigrationService;

    @Autowired
    MemoService memoService;

    @Autowired
    UtilService utilService;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    GtTypeDOA gtTypeDOA;

    @Autowired
    GageAndToolService gageAndToolService;

    private static String getKey(String gtType) {
        return gtType;
    }

    public static String getKey(GtTypeMigrationDTO type) {
        return getKey(type.getGtType().getGtype());
    }

    private String getRecordDetails(GtType type) {
        return type.getGtype();
    }

    private Set<String> filterOutExportedRecords(ExportTracker exportTracker, Set<String> types) {
        Set<String> filteredSet = new HashSet<>();
        if (types != null) {
            for (String type : types) {
                String key = getKey(type);
                if (!exportTracker.getGtTypeSet().contains(key) && !StringHelper.isNullorEmpty(key)) {
                    filteredSet.add(type);
                }
            }
        }
        return filteredSet;
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                            Set<String> gtTypes, List<String> businessUnitList) throws SQLException {
        exportBatch(resultantMigrationDTO, exportTracker, gtTypes, businessUnitList, false);
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                            Set<String> gtTypes, List<String> businessUnitList, boolean isReadableSetup) throws SQLException {
        Set<String> filteredRecords = filterOutExportedRecords(exportTracker, gtTypes);
        if (!filteredRecords.isEmpty()) {
            try {
                exportTracker.getGtTypeSet().addAll(filteredRecords);
                List<String> typeList = new ArrayList<>(filteredRecords);
                List<GtType> typeObjList = gtTypeDOA.getGtTypeList(typeList, businessUnitList);
                Set<String> notificationTemplates = new HashSet<>();
                Set<String> toolFamilies = new HashSet<>();
                for (GtType dbTypeObj : typeObjList) {
                    GtTypeMigrationDTO typeMigrationDTO = new GtTypeMigrationDTO();
                    GtType typeObj = new GtType();
                    BeanUtils.copyProperties(dbTypeObj, typeObj);

                    if (typeObj.getGtTypeExt() == null) {
                        GtTypeExt ext = gageAndToolService.getDefaultGtTypeExt(typeObj);
                        typeObj.setGtTypeExt(ext);
                    }

                    typeMigrationDTO.setGtType(typeObj);

                    typeMigrationDTO.setCommentsMtsnText(getMemoText(typeObj.getCommentsMtsn(), typeObj.getBusinessUnit()));
                    typeMigrationDTO.setCertReportMtsnText(getMemoText(typeObj.getCertReportMtsn(), typeObj.getBusinessUnit()));

                    if(!isReadableSetup) {
                        attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, typeObj.getAttachmentGrp(), moduleName, typeObj.getBusinessUnit());
                    }

                    addNotificationTemplatesForType(typeObj, notificationTemplates);

                    if (!StringHelper.isNullorEmpty(typeObj.getToolFamily())) {
                        toolFamilies.add(typeObj.getToolFamily());
                    }

                    if(!isReadableSetup) {
                        customElementMigrationService.populateUiLayoutInMigrationDTO(resultantMigrationDTO, exportTracker, typeMigrationDTO,
                                typeObj.getGtype(), typeObj.getGtTypePk(), typeObj.getTypeRev(), 1, moduleName,
                                screensForUILayout, typeObj.getBusinessUnit(), businessUnitList);
                    }

                    exportTracker.logExportSuccess(recordType, getRecordDetails(typeObj));
                    resultantMigrationDTO.getGtTypeList().add(typeMigrationDTO);
                }
                if(!isReadableSetup) {
                    notificationTemplateMigrationService.exportBatch(resultantMigrationDTO, exportTracker, notificationTemplates, moduleName, businessUnitList);
                }
                gtToolFamilyMigrationService.exportBatch(resultantMigrationDTO, exportTracker, toolFamilies, businessUnitList);

            } catch (Exception ex) {
                exportTracker.logExportFailureInBatch(recordType, filteredRecords, ex);
                throw ex;
            }
        }
    }

    private void addNotificationTemplatesForType(GtType typeObj, Set<String> templateSet) {
        GtTypeExt ext = typeObj.getGtTypeExt();
        if (ext != null) {
            if (!StringHelper.isNullorEmpty(ext.getNotiTempltEscalation())) {
                templateSet.add(ext.getNotiTempltEscalation());
            }
            if (!StringHelper.isNullorEmpty(ext.getNotiTempltWarnUser())) {
                templateSet.add(ext.getNotiTempltWarnUser());
            }
            if (!StringHelper.isNullorEmpty(ext.getGtPrgNotifTemplt())) {
                templateSet.add(ext.getGtPrgNotifTemplt());
            }
        }
    }

    private String getMemoText(Long mtsn, String businessUnit) {
        if (mtsn != null && mtsn > 0) {
            return memoService.getMemoText(new MemoRequestDTO(moduleName, "A", mtsn), businessUnit).getMemoHtml();
        }
        return null;
    }

    public void importAllFromResultantMigrationDTO(ImportTracker tracker, ResultantMigrationDTO migrationDTO) {
        List<GtTypeMigrationDTO> recordList = migrationDTO.getGtTypeList();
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
                                     List<GtTypeMigrationDTO> typeList) {
        List<String> types = typeList.stream().map(GtTypeMigrationDTO::getGtType).map(GtType::getGtype).collect(Collectors.toList());
        Map<String, RecordIdentityInfo> pkMap = gtTypeDOA.getGtTypeIdentityInfo(importTracker.getConfiguration().getBusinessUnitList(), types);
        Map<String, RecordIdentityInfo> typeRevAndBuMap = gtTypeDOA.getGtTypeHistIdentityInfo(importTracker.getConfiguration().getBusinessUnitList(), types);
        importChildEntityRecords(importTracker, migrationDTO);
        for (GtTypeMigrationDTO gtTypeMigrationDTO : typeList) {
            importSingleType(importTracker, migrationDTO, gtTypeMigrationDTO, pkMap, typeRevAndBuMap);
        }
    }

    private void importChildEntityRecords(ImportTracker importTracker, ResultantMigrationDTO migrationDTO) {
        try {
            notificationTemplateMigrationService.importAllNotificationTemplates(migrationDTO, importTracker, importTracker.getConfiguration().getBusinessUnitList());
            gtToolFamilyMigrationService.importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
        } catch (Exception ex) {
            importTracker.logDependencyException(recordType, ex);
        }
    }

    private void importSingleType(ImportTracker importTracker,
                                  ResultantMigrationDTO resultantMigrationDTO,
                                  GtTypeMigrationDTO typeMigrationDTO,
                                  Map<String, RecordIdentityInfo> pkMap,
                                  Map<String, RecordIdentityInfo> typeRevAndBuMap) {
        GtType typeObj = typeMigrationDTO.getGtType();
        RecordAndStatus<GtTypeMigrationDTO> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getGtTypeMap(), getKey(typeMigrationDTO), typeMigrationDTO);
        RecordIdentityInfo pkInfo = pkMap.getOrDefault(typeObj.getGtype(), null);
        RecordIdentityInfo revInfo = typeRevAndBuMap.getOrDefault(typeObj.getGtype(), null);
        ImportTracker.OPERATION_TYPE operationType = getOperationType(pkInfo != null && pkInfo.getPk() > 0, importTracker);
        try {
            if (operationType == null) {
                recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                importTracker.logDuplicate(recordType, getRecordDetails(typeMigrationDTO.getGtType()));
            } else {
                importTracker.logProcessing(recordType, getRecordDetails(typeObj));
                importTypeMainRecord(typeMigrationDTO, pkInfo, revInfo, importTracker, operationType);
                recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                importTracker.logProcessing(recordType + " " + ImportTracker.UI_CONFIGURATION_AND_DATA_SEGMENT, getRecordDetails(typeObj));
                customElementMigrationService.saveCustomElementRelRecordsAndUILayout(
                        resultantMigrationDTO,
                        typeObj.getGtype(),
                        typeObj.getGtTypePk(),
                        typeObj.getTypeRev(),
                        1,
                        typeObj.getBusinessUnit(),
                        typeObj.getRevDate(),
                        typeMigrationDTO.getgUiCustomRecords(),
                        typeMigrationDTO.getgUiRecordsToElementsList(),
                        typeMigrationDTO.getgUiLayoutList(),
                        importTracker);
                importTracker.logSaveSuccessful(recordType, getRecordDetails(typeObj), operationType);
            }
        } catch (Throwable ex) {
            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
            importTracker.logException(recordType, getRecordDetails(typeObj), operationType, ex);
        }
    }

    private void importTypeMainRecord(GtTypeMigrationDTO typeMigrationDTO, RecordIdentityInfo pkInfo, RecordIdentityInfo revInfo,
                                      ImportTracker importTracker, ImportTracker.OPERATION_TYPE operationType) throws Throwable {
        GtType typeObj = typeMigrationDTO.getGtType();
        String srcBusinessUnit = typeObj.getBusinessUnit();
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE && pkInfo != null) {
            typeObj.setGtTypePk(pkInfo.getPk());
        } else {
            typeObj.setGtTypePk(0);
        }
        String businessUnit = importTracker.getConfiguration().getBusinessUnit();
        long revision = 1;
        if (revInfo != null) {
            revision = revInfo.getRevision() + 1;
            businessUnit = revInfo.getBusinessUnit();
        }

        typeObj.setTypeRev(revision);
        typeObj.setBusinessUnit(businessUnit);
        GtTypeExt ext = typeObj.getGtTypeExt();
        if (ext != null) {
            ext.setGtType(typeObj);
            if (pkInfo != null) {
                ext.setGtTypePk(pkInfo.getExtPk());
            } else {
                ext.setGtTypePk(0);
            }
            ext.setBusinessUnit(typeObj.getBusinessUnit());
            ext.setTypeRev(typeObj.getTypeRev());
            ext.setGtype(typeObj.getGtype());
            ext.setNotiTempltEscalation(validateNotificationTemplate(ext.getNotiTempltEscalation(), importTracker));
            ext.setGtPrgNotifTemplt(validateNotificationTemplate(ext.getGtPrgNotifTemplt(), importTracker));
            ext.setNotiTempltWarnUser(validateNotificationTemplate(ext.getNotiTempltWarnUser(), importTracker));
        }
        typeObj.setRevDate(dateUtils.getCurrentUTCDate());
        typeObj.setWhoModified(utilService.getCurrentLoginId());
        typeObj.setToolFamily(validateImportedRecord(importTracker.getRecordMapForImport().getGtToolFamilyMap(),
                typeObj.getToolFamily(), typeObj.getToolFamily()));
        typeObj.setCommentsMtsn(saveMemoHtml(businessUnit, typeMigrationDTO.getCommentsMtsnText()));
        typeObj.setCertReportMtsn(saveMemoHtml(businessUnit, typeMigrationDTO.getCertReportMtsnText()));
        typeObj.setAttachmentGrp(attachmentMigrationService.importAttachmentGrp(importTracker, typeObj.getAttachmentGrp(), moduleName, srcBusinessUnit, typeObj.getBusinessUnit()));
        gtTypeDOA.saveOrUpdateGtType(typeObj, typeObj.getGtTypePk() == 0);
    }

    private String validateNotificationTemplate(String template, ImportTracker tracker) {
        return validateImportedRecord(tracker.getRecordMapForImport().getNotificationTemplateMap(),
                NotificationTemplateMigrationService.getKey(template, moduleName),
                template);
    }

    private long saveMemoHtml(String businessUnit, String htmlText) throws IOException {
        if (StringHelper.isNullorEmpty(htmlText)) {
            return 0;
        }
        return memoService.saveMemoHtml(moduleName, businessUnit, htmlText, 0L);
    }
}
