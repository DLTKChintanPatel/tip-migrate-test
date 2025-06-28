// LINT_TAG DCB0378AF28B713CB2ED8B4EA048BCE204332A185B8891A40B562D1FE99FF266
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.IpTypeDAO;
import com.tiptech.tipqadatamodel.dao.ZGlobalIdDAO;
import com.tiptech.tipqadatamodel.domain.IpType;
import com.tiptech.tipqadatamodel.domain.IpTypeExt;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.IpTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.IpTypeService;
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

@Service(value = "IpTypeMigrationService")
public class IpTypeMigrationService extends BaseMigrationService {
    final String recordType = "IP Type";
    final String ImportExportKeyForList = "ipTypeList";
    final String moduleName = "IP";
    final List<String> screensForUILayout = Arrays.asList(
            "ipInspectCreateUi",
            "ipInspectIdent"
    );

    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    @Autowired
    CustomElementMigrationService customElementMigrationService;

    @Autowired
    GOperationStatusMigrationService gOperationStatusMigrationService;

    @Autowired
    IpTypeService ipTypeService;

    @Autowired
    MemoService memoService;

    @Autowired
    UtilService utilService;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    IpTypeDAO ipTypeDAO;

    @Autowired
    ZGlobalIdDAO zGlobalIdDAO;

    private static String getKey(String type) {
        return type;
    }

    public static String getKey(IpTypeMigrationDTO type) {
        return getKey(type.getIpType().getTypeCode());
    }

    private String getRecordDetails(IpType type) {
        return type.getTypeCode();
    }

    private Set<String> filterOutExportedRecords(ExportTracker exportTracker, Set<String> types) {
        Set<String> filteredSet = new HashSet<>();
        if (types != null) {
            for (String type : types) {
                String key = getKey(type);
                if (!exportTracker.getIpTypeSet().contains(key) && !StringHelper.isNullorEmpty(key)) {
                    filteredSet.add(type);
                }
            }
        }
        return filteredSet;
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                            Set<String> ipTypes, List<String> businessUnitList) throws SQLException {
        exportBatch(resultantMigrationDTO, exportTracker, ipTypes, businessUnitList, false);
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                            Set<String> ipTypes, List<String> businessUnitList, boolean isReadablesetup) throws SQLException {
        Set<String> filteredRecords = filterOutExportedRecords(exportTracker, ipTypes);
        if (!filteredRecords.isEmpty()) {
            try {
                exportTracker.getIpTypeSet().addAll(filteredRecords);
                List<String> typeList = new ArrayList<>(filteredRecords);
                List<String> buList = new ArrayList<>();
                buList.add(exportTracker.getBusinessUnit());
                List<IpType> typeObjList = ipTypeDAO.getLatestIpTypes(typeList, isReadablesetup ? businessUnitList: buList);
                Set<String> operationStatusSet = new HashSet<>();
                for (IpType dbTypeObj : typeObjList) {
                    IpTypeMigrationDTO typeMigrationDTO = new IpTypeMigrationDTO();
                    IpType typeObj = new IpType();
                    BeanUtils.copyProperties(dbTypeObj, typeObj);
                    if (typeObj.getIpTypeExt() == null) {
                        IpTypeExt ext = ipTypeService.getIpExtensionProperty(typeObj);
                        ext.setIpTypePk(typeObj.getIpTypePk());
                        ext.setIpType(typeObj);
                        typeObj.setIpTypeExt(ext);
                    }
                    typeMigrationDTO.setIpType(typeObj);

                    typeMigrationDTO.setCommentsMtsnText(getMemoText(typeObj.getCommentsMtsn(), typeObj.getBusinessUnit()));
                    typeMigrationDTO.setPageHeaderMtsnText(getMemoText(typeObj.getPageHeaderMtsn(), typeObj.getBusinessUnit()));
                    typeMigrationDTO.setPageFooterMtsnText(getMemoText(typeObj.getPageFooterMtsn(), typeObj.getBusinessUnit()));

                    if(!isReadablesetup) {
                        attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, typeObj.getAttachmentGrp(), moduleName, typeObj.getBusinessUnit());
                    }

                    addOperationStatusForType(typeObj, operationStatusSet);

                    if(!isReadablesetup) {
                        customElementMigrationService.populateUiLayoutInMigrationDTO(resultantMigrationDTO, exportTracker, typeMigrationDTO,
                                typeObj.getTypeCode(),
                                typeObj.getIpTypeKey() == null ? 0 : typeObj.getIpTypeKey(),
                                typeObj.getTypeRev(), typeObj.getTypeRev(), moduleName,
                                screensForUILayout, typeObj.getBusinessUnit(), businessUnitList);
                    }

                    resultantMigrationDTO.getIpTypeList().add(typeMigrationDTO);
                    exportTracker.logExportSuccess(recordType, getRecordDetails(dbTypeObj));
                }
                gOperationStatusMigrationService.exportBatch(resultantMigrationDTO, exportTracker, operationStatusSet, businessUnitList);

            } catch (Exception ex) {
                exportTracker.logExportFailureInBatch(recordType, filteredRecords, ex);
                throw ex;
            }
        }
    }

    private void addOperationStatusForType(IpType typeObj, Set<String> operationStatusSet) {
        addOperationStatus(typeObj.getDfltCritStatus(), operationStatusSet);
        addOperationStatus(typeObj.getDfltCritStatusOnPass(), operationStatusSet);
        addOperationStatus(typeObj.getDfltCritStatusOnFail(), operationStatusSet);
    }

    private void addOperationStatus(String operationStatus, Set<String> operationStatusSet) {
        if (!StringHelper.isNullorEmpty(operationStatus)) {
            operationStatusSet.add(operationStatus);
        }
    }

    private String getMemoText(Long mtsn, String businessUnit) {
        if (mtsn != null && mtsn > 0) {
            return memoService.getMemoText(new MemoRequestDTO(moduleName, "A", mtsn), businessUnit).getMemoHtml();
        }
        return null;
    }

    public void importAllFromResultantMigrationDTO(ImportTracker tracker, ResultantMigrationDTO migrationDTO) {
        List<IpTypeMigrationDTO> recordList = migrationDTO.getIpTypeList();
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
                                     List<IpTypeMigrationDTO> typeList) {
        List<String> types = typeList.stream().map(IpTypeMigrationDTO::getIpType).map(IpType::getTypeCode).collect(Collectors.toList());
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(importTracker.getConfiguration().getBusinessUnit());
        Map<String, IpType> existingIpTypeMap = ipTypeDAO.getLatestIpTypeMap(types, businessUnitList);
        importChildEntityRecords(importTracker, migrationDTO);
        for (IpTypeMigrationDTO typeMigrationDTO : typeList) {
            importSingleType(importTracker, migrationDTO, typeMigrationDTO, existingIpTypeMap);
        }
    }

    private void importChildEntityRecords(ImportTracker importTracker, ResultantMigrationDTO migrationDTO) {
        try {
            gOperationStatusMigrationService.importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
        } catch (Exception ex) {
            importTracker.logDependencyException(recordType, ex);
        }
    }

    private void importSingleType(ImportTracker importTracker,
                                  ResultantMigrationDTO resultantMigrationDTO,
                                  IpTypeMigrationDTO typeMigrationDTO,
                                  Map<String, IpType> existingIpTypeMap) {
        IpType typeObj = typeMigrationDTO.getIpType();
        RecordAndStatus<IpTypeMigrationDTO> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getIpTypeMap(), getKey(typeMigrationDTO), typeMigrationDTO);
        IpType existingRecord = existingIpTypeMap.getOrDefault(typeObj.getTypeCode(), null);
        ImportTracker.OPERATION_TYPE operationType = getOperationType(existingRecord != null && existingRecord.getIpTypePk() > 0, importTracker);
        try {
            if (operationType == null) {
                recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                importTracker.logDuplicate(recordType, getRecordDetails(typeMigrationDTO.getIpType()));
            } else {
                importTracker.logProcessing(recordType, getRecordDetails(typeObj));
                importTypeMainRecord(typeMigrationDTO, existingRecord, importTracker, operationType);
                recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                importTracker.logProcessing(recordType + " " + ImportTracker.UI_CONFIGURATION_AND_DATA_SEGMENT, getRecordDetails(typeObj));
                customElementMigrationService.saveCustomElementRelRecordsAndUILayout(
                        resultantMigrationDTO,
                        typeObj.getTypeCode(),
                        typeObj.getIpTypeKey(),
                        typeObj.getTypeRev(),
                        typeObj.getTypeRev(),
                        typeObj.getBusinessUnit(),
                        typeObj.getRevisionDate(),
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

    private void importTypeMainRecord(IpTypeMigrationDTO typeMigrationDTO, IpType existingRecord,
                                      ImportTracker importTracker, ImportTracker.OPERATION_TYPE operationType) throws Throwable {
        IpType typeObj = typeMigrationDTO.getIpType();
        String srcBusinessUnit = typeObj.getBusinessUnit();
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE && existingRecord != null) {
            typeObj.setTypeRev(existingRecord.getTypeRev() + 1);
            typeObj.setBusinessUnit(existingRecord.getBusinessUnit());
            typeObj.setIpTypeKey(existingRecord.getIpTypeKey());
            existingRecord.setRStatus("I");
        } else {
            typeObj.setTypeRev(1);
            typeObj.setBusinessUnit(importTracker.getConfiguration().getBusinessUnit());
            typeObj.setIpTypeKey(null);
        }
        typeObj.setIpTypePk(0);
        if (typeObj.getIpTypeKey() == null || typeObj.getIpTypeKey() == 0) {
            long res = zGlobalIdDAO.getNextId("IP_TYPE_KEY");
            typeObj.setIpTypeKey(res);
        }
        IpTypeExt ext = typeObj.getIpTypeExt(); // should not be null since the case handled in export
        if (ext != null) {
            typeObj.setIpTypeExt(ext);
            ext.setIpType(typeObj);
            ext.setIpTypePk(typeObj.getIpTypePk());
            ext.setBusinessUnit(typeObj.getBusinessUnit());
            ext.setTypeRev(typeObj.getTypeRev());
            ext.setTypeCode(typeObj.getTypeCode());
        }
        typeObj.setRevisionDate(dateUtils.getCurrentUTCDate());
        typeObj.setRevisedBy(utilService.getCurrentLoginId());

        typeObj.setDfltCritStatus(validateImportedRecord(importTracker.getRecordMapForImport().getgOperationStatusMap(),
                typeObj.getDfltCritStatus(), typeObj.getDfltCritStatus()));
        typeObj.setDfltCritStatusOnPass(validateImportedRecord(importTracker.getRecordMapForImport().getgOperationStatusMap(),
                typeObj.getDfltCritStatusOnPass(), typeObj.getDfltCritStatusOnPass()));
        typeObj.setDfltCritStatusOnFail(validateImportedRecord(importTracker.getRecordMapForImport().getgOperationStatusMap(),
                typeObj.getDfltCritStatusOnFail(), typeObj.getDfltCritStatusOnFail()));

        typeObj.setCommentsMtsn(saveMemoHtml(typeObj.getBusinessUnit(), typeMigrationDTO.getCommentsMtsnText()));
        typeObj.setPageHeaderMtsn(saveMemoHtml(typeObj.getBusinessUnit(), typeMigrationDTO.getPageHeaderMtsnText()));
        typeObj.setPageFooterMtsn(saveMemoHtml(typeObj.getBusinessUnit(), typeMigrationDTO.getPageFooterMtsnText()));

        typeObj.setAttachmentGrp(attachmentMigrationService.importAttachmentGrp(importTracker, typeObj.getAttachmentGrp(), moduleName, srcBusinessUnit, typeObj.getBusinessUnit()));
        ipTypeDAO.saveUpdateDeleteIpType(typeObj, existingRecord, existingRecord == null, false);
    }

    private long saveMemoHtml(String businessUnit, String htmlText) throws IOException {
        if (StringHelper.isNullorEmpty(htmlText)) {
            return 0;
        }
        return memoService.saveMemoHtml(moduleName, businessUnit, htmlText, 0L);
    }
}
