// LINT_TAG 8305DA0E514C0C924524F104C10F277B46D7E4097ADF3BE28BBE53B3AAB665C5
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GLocationCodeDAO;
import com.tiptech.tipqadatamodel.domain.GLocationCodes;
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

@Service(value = "GLocationCodesMigrationService")
public class GLocationCodesMigrationService extends BaseMigrationService {
    final String recordType = "Location Code";
    final String ImportExportKeyForList = "gLocationCodesList";

    @Autowired
    GLocationCodeDAO gLocationCodeDAO;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> locationCodes, List<String> businessUnitList) {
        Set<String> newLocationCodes = locationCodes.stream().filter(code -> !exportTracker.getLocationCodeSet().contains(code) && !StringHelper.isNullorEmpty(code)).collect(Collectors.toSet());
        if (!newLocationCodes.isEmpty()) {
            try {
                List<GLocationCodes> locationCodeObjList = gLocationCodeDAO.getGLocationCodesList(new ArrayList<>(newLocationCodes), businessUnitList);
                exportTracker.getLocationCodeSet().addAll(newLocationCodes);
                for (GLocationCodes locationCode : locationCodeObjList) {
                    resultantMigrationDTO.getgLocationCodesList().add(locationCode);
                    newLocationCodes.remove(locationCode.getLocateCode());
                    exportTracker.logExportSuccess(recordType, locationCode.getLocateCode());
                }
                for (String locationCode : newLocationCodes) {
                    exportTracker.logNotFound(recordType, locationCode);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", newLocationCodes), ex);
                throw ex;
            }
        }
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getgLocationCodesList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                Map<String, GLocationCodes> existingLocationCode = getExistingLocationCodeMap(resultantMigrationDTO.getgLocationCodesList(), businessUnitList);
                for (GLocationCodes locationCode : resultantMigrationDTO.getgLocationCodesList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingLocationCode.get(locationCode.getLocateCode()) != null, importTracker);
                    RecordAndStatus<GLocationCodes> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getLocationCodeMap(), locationCode.getLocateCode(), locationCode);
                    if (!isNull(operationType)) {
                        try {
                            locationCode.setDateRevised(currentDate);
                            locationCode.setRevisedBy(userInfo.getLoginId());
                            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                                GLocationCodes previousRecord = existingLocationCode.get(locationCode.getLocateCode());
                                locationCode.setGLocationCodesPk(previousRecord.getGLocationCodesPk());
                                locationCode.setBusinessUnit(previousRecord.getBusinessUnit());
                            } else {
                                locationCode.setGLocationCodesPk(0);
                                locationCode.setBusinessUnit(userInfo.getBusinessUnit());
                            }
                            gLocationCodeDAO.saveOrUpdate(locationCode);
                            importTracker.logSaveSuccessful(recordType, locationCode.getLocateCode(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, locationCode.getLocateCode(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, locationCode.getLocateCode());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private Map<String, GLocationCodes> getExistingLocationCodeMap(List<GLocationCodes> locationCodesList, List<String> businessUnitList) {
        List<GLocationCodes> existingList = gLocationCodeDAO.getGLocationCodesList(
                locationCodesList.stream().map(GLocationCodes::getLocateCode).collect(Collectors.toList()),
                businessUnitList);
        Map<String, GLocationCodes> existingMap = new HashMap<>();
        if (!isNull(existingList)) {
            existingMap = ListUtils.listToMap(existingList, GLocationCodes::getLocateCode);
        }
        return existingMap;
    }
}
