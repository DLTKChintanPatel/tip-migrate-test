// LINT_TAG E45365CB909BA86B4058950231BC4E86741F13E19C06C4381424E200C31B3C31
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.DispositionCodesDAO;
import com.tiptech.tipqadatamodel.domain.GDispCodes;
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

@Service(value = "GDispCodesMigrationService")
public class GDispCodesMigrationService extends BaseMigrationService {
    final String recordType = "Disposition Code";
    final String ImportExportKeyForList = "gDispCodesList";

    @Autowired
    DispositionCodesDAO dispositionCodesDAO;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> dispCodes, List<String> businessUnitList) {
        Set<String> newDispCodes = dispCodes.stream().filter(dispCode -> !exportTracker.getDispCodeSet().contains(dispCode) && !StringHelper.isNullorEmpty(dispCode)).collect(Collectors.toSet());
        if (!newDispCodes.isEmpty()) {
            try {
                List<GDispCodes> dispCodeObjList = dispositionCodesDAO.getGDispCodesList(new ArrayList<>(newDispCodes), businessUnitList);
                exportTracker.getDispCodeSet().addAll(newDispCodes);
                for (GDispCodes dispCode : dispCodeObjList) {
                    resultantMigrationDTO.getgDispCodesList().add(dispCode);
                    newDispCodes.remove(dispCode.getDisCode());
                    exportTracker.logExportSuccess(recordType, dispCode.getDisCode());
                }
                for (String dispCode : newDispCodes) {
                    exportTracker.logNotFound(recordType, dispCode);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", newDispCodes), ex);
                throw ex;
            }
        }
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getgDispCodesList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                Map<String, GDispCodes> existingDispCode = getExistingDispCodeMap(resultantMigrationDTO.getgDispCodesList(), businessUnitList);
                for (GDispCodes dispCode : resultantMigrationDTO.getgDispCodesList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingDispCode.get(dispCode.getDisCode()) != null, importTracker);
                    RecordAndStatus<GDispCodes> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getDispCodesMap(), dispCode.getDisCode(), dispCode);
                    if (!isNull(operationType)) {
                        try {
                            dispCode.setDateRevised(currentDate);
                            dispCode.setRevisedBy(userInfo.getLoginId());
                            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                                GDispCodes previousRecord = existingDispCode.get(dispCode.getDisCode());
                                dispCode.setGDispCodesPk(previousRecord.getGDispCodesPk());
                                dispCode.setBusinessUnit(previousRecord.getBusinessUnit());
                            } else {
                                dispCode.setGDispCodesPk(0);
                                dispCode.setBusinessUnit(userInfo.getBusinessUnit());
                            }
                            dispositionCodesDAO.saveOrUpdate(dispCode);
                            importTracker.logSaveSuccessful(recordType, dispCode.getDisCode(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, dispCode.getDisCode(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, dispCode.getDisCode());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private Map<String, GDispCodes> getExistingDispCodeMap(List<GDispCodes> dispCodesList, List<String> businessUnitList) {
        List<GDispCodes> existingList = dispositionCodesDAO.getGDispCodesList(
                dispCodesList.stream().map(GDispCodes::getDisCode).collect(Collectors.toList()),
                businessUnitList);
        Map<String, GDispCodes> existingMap = new HashMap<>();
        if (!isNull(existingList)) {
            existingMap = ListUtils.listToMap(existingList, GDispCodes::getDisCode);
        }
        return existingMap;
    }
}
