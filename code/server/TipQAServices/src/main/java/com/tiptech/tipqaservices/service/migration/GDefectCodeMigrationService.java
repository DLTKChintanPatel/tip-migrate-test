// LINT_TAG 73485FCDDDB45C9BEDC1603794CA80B78293D5DBC85D76AC46D83AFC44275CA1
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.DefectCodesDAO;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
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

@Service(value = "GDefectCodeMigrationService")
public class GDefectCodeMigrationService extends BaseMigrationService {
    final String recordType = "Defect Code";
    final String ImportExportKeyForList = "defectCodesList";

    @Autowired
    DefectCodesDAO defectCodesDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                 List<String> defectCodes, String moduleType, List<String> businessUnitList) {

        Set<String> newDefectCodes = defectCodes.stream()
                .filter(item -> !exportTracker.getDefectCodeSet().contains(item) && !StringHelper.isNullorEmpty(item))
                .collect(Collectors.toSet());

        if (!newDefectCodes.isEmpty()) {
            try {
                List<GDefectCodes> defectCodeList = defectCodesDAO.getDefectCodeList(new ArrayList<>(newDefectCodes), businessUnitList);
                for (GDefectCodes gDefectCodes : defectCodeList) {
                    resultantMigrationDTO.getDefectCodesList().add(gDefectCodes);
                    exportTracker.getDefectCodeSet().add(gDefectCodes.getDefectCode());
                    newDefectCodes.remove(gDefectCodes.getDefectCode());
                    exportTracker.logExportSuccess(recordType, gDefectCodes.getDefectCode() + ", " + moduleType);
                }
                for (String defectCode : newDefectCodes) {
                    exportTracker.logNotFound(recordType, defectCode + ", " + moduleType);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", newDefectCodes), ex);
                throw ex;
            }
        }
    }

    private Map<String, GDefectCodes> getExistingDefectCodeMap(List<GDefectCodes> defectCodeToExportList, List<String> businessUnitList) {
        List<String> defectCodes = defectCodeToExportList.stream().map(GDefectCodes::getDefectCode).collect(Collectors.toList());
        List<GDefectCodes> existingDefectCodes = defectCodesDAO.getDefectCodeList(defectCodes, businessUnitList);
        Map<String, GDefectCodes> existingDefectCodeMap = new HashMap<>();
        if (!isNull(existingDefectCodes)) {
            existingDefectCodeMap = ListUtils.listToMap(existingDefectCodes, GDefectCodes::getDefectCode);
        }
        return existingDefectCodeMap;
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getDefectCodesList())
                && !resultantMigrationDTO.getDefectCodesList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                Map<String, GDefectCodes> existingDefectCodeMap = getExistingDefectCodeMap(resultantMigrationDTO.getDefectCodesList(), businessUnitList);

                for (GDefectCodes defectCode : resultantMigrationDTO.getDefectCodesList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingDefectCodeMap.get(defectCode.getDefectCode()) != null, importTracker);
                    RecordAndStatus<GDefectCodes> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getDefectCodesMap(), defectCode.getDefectCode(), defectCode);
                    if (!isNull(operationType)) {
                        try {
                            defectCode.setDateRevised(currentDate);
                            defectCode.setRevisedBy(userInfo.getLoginId());
                            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                                GDefectCodes previousRecord = existingDefectCodeMap.get(defectCode.getDefectCode());
                                defectCode.setGDefectCodesPk(previousRecord.getGDefectCodesPk());
                                defectCode.setBusinessUnit(previousRecord.getBusinessUnit());
                            } else {
                                defectCode.setGDefectCodesPk(0);
                                defectCode.setBusinessUnit(userInfo.getBusinessUnit());
                            }
                            defectCodesDAO.saveOrUpdate(defectCode);
                            importTracker.logSaveSuccessful(recordType, defectCode.getDefectCode(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, defectCode.getDefectCode(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, defectCode.getDefectCode());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }
}
