// LINT_TAG 3E05F11EFBF157A58043075C27229D19E0FA0BBE59159D4B15B8B7BADD0337EE
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GClassCodeDAO;
import com.tiptech.tipqadatamodel.domain.GClassCode;
import com.tiptech.tipqadatamodel.domain.GClassCodeExt;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "GClassCodeMigrationService")
public class GClassCodeMigrationService extends BaseMigrationService {
    final String recordType = "Class Code";
    final String ImportExportKeyForList = "gClassCodeList";

    @Autowired
    GClassCodeDAO gClassCodeDAO;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, List<String> classCodes, List<String> businessUnitList) {
        Set<String> newClassCodes = classCodes.stream().filter(item -> !exportTracker.getClassCodeSet().contains(item) && !StringHelper.isNullorEmpty(item)).collect(Collectors.toSet());
        if (!newClassCodes.isEmpty()) {
            try {
                List<GClassCode> gClassCodeList = gClassCodeDAO.getClassCodeList(new ArrayList<>(newClassCodes), businessUnitList);
                exportTracker.getClassCodeSet().addAll(newClassCodes);
                for (GClassCode gClassCode : gClassCodeList) {
                    resultantMigrationDTO.getClassCodeList().add(gClassCode);
                    newClassCodes.remove(gClassCode.getClassification());
                    exportTracker.logExportSuccess(recordType, gClassCode.getClassification());
                }
                for (String classCode : newClassCodes) {
                    exportTracker.logNotFound(recordType, classCode);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", newClassCodes), ex);
                throw ex;
            }
        }
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getClassCodeList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                Map<String, GClassCode> existingClassCode = getExistingClassCodeMap(resultantMigrationDTO.getClassCodeList(), businessUnitList);
                for (GClassCode classCode : resultantMigrationDTO.getClassCodeList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingClassCode.get(classCode.getClassification()) != null, importTracker);
                    RecordAndStatus<GClassCode> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getClassCodeMap(), classCode.getClassification(), classCode);
                    if (!isNull(operationType)) {
                        try {
                            importClassCode(classCode, currentDate, operationType, existingClassCode);
                            importTracker.logSaveSuccessful(recordType, classCode.getClassification(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, classCode.getClassification(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, classCode.getClassification());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private Map<String, GClassCode> getExistingClassCodeMap(List<GClassCode> classCodeList, List<String> businessUnitList) {
        List<GClassCode> existingClassCodeList = gClassCodeDAO.getClassCodeList(
                classCodeList.stream().map(GClassCode::getClassification).collect(Collectors.toList()),
                businessUnitList);
        Map<String, GClassCode> existingClassCode = new HashMap<>();
        if (!isNull(existingClassCodeList)) {
            existingClassCode = ListUtils.listToMap(existingClassCodeList, GClassCode::getClassification);
        }
        return existingClassCode;
    }

    private void importClassCode(GClassCode classCode, Date currentDate, ImportTracker.OPERATION_TYPE operationType, Map<String, GClassCode> existingClassCode) {
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            GClassCode previousRecord = existingClassCode.get(classCode.getClassification());
            classCode.setGClassCodePk(previousRecord.getGClassCodePk());
            classCode.setBusinessUnit(previousRecord.getBusinessUnit());
        } else {
            classCode.setGClassCodePk(0);
            classCode.setBusinessUnit(userInfo.getBusinessUnit());
        }
        gClassCodeDAO.saveOrUpdate(classCode);
        GClassCodeExt ext = new GClassCodeExt();
        ext.setGClassCodePk(classCode.getGClassCodePk());
        ext.setBusinessUnit(classCode.getBusinessUnit());
        ext.setRevisedBy(userInfo.getLoginId());
        ext.setDateRevised(currentDate);
        gClassCodeDAO.saveOrUpdate(ext);
    }
}
