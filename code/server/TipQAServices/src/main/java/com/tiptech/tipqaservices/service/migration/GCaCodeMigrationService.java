// LINT_TAG E5EA841440F8B702A0EFFD7A912A8889FA7115A6A7CB7090B79A0BA06F95A6C7
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GCaCodeDAO;
import com.tiptech.tipqadatamodel.domain.GCaCode;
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

@Service(value = "GCaCodeMigrationService")
public class GCaCodeMigrationService extends BaseMigrationService {
    final String recordType = "Correct Code";
    final String ImportExportKeyForList = "gCaCodeList";

    @Autowired
    private GCaCodeDAO gCaCodeDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, String moduleType, Set<String> correctCodes, List<String> businessUnitList) {
        boolean success = true;
        Set<String> filteredCorrectCodes = correctCodes.stream().filter(correctCode -> !exportTracker.getCorrectCodeSet().contains(correctCode) && !StringHelper.isNullorEmpty(correctCode)).collect(Collectors.toSet());
        if (!filteredCorrectCodes.isEmpty()) {
            try {
                List<GCaCode> gCaCodeList = gCaCodeDAO.getGCaCodeList(new ArrayList<>(filteredCorrectCodes), businessUnitList, null);
                exportTracker.getCorrectCodeSet().addAll(filteredCorrectCodes);
                for (GCaCode gCaCode : gCaCodeList) {
                    resultantMigrationDTO.getgCaCodeList().add(gCaCode);
                    filteredCorrectCodes.remove(gCaCode.getCorrectCode());
                    exportTracker.logExportSuccess(recordType, gCaCode.getCorrectCode() + ", " + moduleType);
                }
                for (String correctCode : filteredCorrectCodes) {
                    exportTracker.logNotFound(recordType, correctCode + ", " + moduleType);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", filteredCorrectCodes), ex);
                success = false;
            }
        }
        return success;
    }

    private Map<String, GCaCode> getExistingCaCodeMap(List<GCaCode> gCaCodeToExportList, List<String> businessUnitList) {
        List<String> caCodes = gCaCodeToExportList.stream().map(GCaCode::getCorrectCode).collect(Collectors.toList());
        List<GCaCode> existingCaCodeList = gCaCodeDAO.getGCaCodeList(caCodes, businessUnitList, null);
        Map<String, GCaCode> existingCaCodeMap = new HashMap<>();
        if (!isNull(existingCaCodeList)) {
            existingCaCodeMap = ListUtils.listToMap(existingCaCodeList, GCaCode::getCorrectCode);
        }
        return existingCaCodeMap;
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getgCaCodeList())
                && !resultantMigrationDTO.getgCaCodeList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                Map<String, GCaCode> existingCaCodeMap = getExistingCaCodeMap(resultantMigrationDTO.getgCaCodeList(), businessUnitList);
                for (GCaCode gCaCode : resultantMigrationDTO.getgCaCodeList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingCaCodeMap.get(gCaCode.getCorrectCode()) != null, importTracker);
                    RecordAndStatus<GCaCode> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getCorrectCodeMap(), gCaCode.getCorrectCode(), gCaCode);
                    if (!isNull(operationType)) {
                        try {
                            gCaCode.setDateRevised(currentDate);
                            gCaCode.setRevisedBy(userInfo.getLoginId());
                            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                                GCaCode previousRecord = existingCaCodeMap.get(gCaCode.getCorrectCode());
                                gCaCode.setGCaCodePk(previousRecord.getGCaCodePk());
                                gCaCode.setBusinessUnit(previousRecord.getBusinessUnit());
                            } else {
                                gCaCode.setGCaCodePk(0);
                                gCaCode.setBusinessUnit(userInfo.getBusinessUnit());
                            }
                            gCaCodeDAO.saveOrUpdate(gCaCode);
                            importTracker.logSaveSuccessful(recordType, gCaCode.getCorrectCode(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, gCaCode.getCorrectCode(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, gCaCode.getCorrectCode());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }
}
