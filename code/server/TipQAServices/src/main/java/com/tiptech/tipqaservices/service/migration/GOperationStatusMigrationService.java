// LINT_TAG 66F6A0BB10411D110ECEB23FEEF203889D76FD2B0A6C422927EA1193A51EDA5D
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GOperationStatusDAO;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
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

@Service(value = "GOperationStatusMigrationService")
public class GOperationStatusMigrationService extends BaseMigrationService {
    final String ImportExportKeyForList = "gOperationStatusList";
    final String recordType = "Operation Status";

    @Autowired
    private GOperationStatusDAO gOperationStatusDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    public static String getKey(GOperationStatus operationStatus) {
        return operationStatus.getStatusCode();
    }

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> operationStatusList, List<String> businessUnitList) {
        boolean success = true;
        operationStatusList = operationStatusList.stream().filter(operationStatus -> !exportTracker.getgOperationStatusSet().contains(operationStatus) && !StringHelper.isNullorEmpty(operationStatus)).collect(Collectors.toSet());
        if(!operationStatusList.isEmpty()) {
            try {
                List<GOperationStatus> gOperationStatusObjList = gOperationStatusDAO.getOperationStatusList(new ArrayList<>(operationStatusList), businessUnitList);

                for (GOperationStatus gOperationStatus : gOperationStatusObjList) {
                    resultantMigrationDTO.getgOperationStatusList().add(gOperationStatus);
                    exportTracker.getgOperationStatusSet().add(gOperationStatus.getStatusCode());
                    operationStatusList.remove(gOperationStatus.getStatusCode());
                    exportTracker.logExportSuccess(recordType, gOperationStatus.getStatusCode());
                }

                for (String gOperationStatus : operationStatusList) {
                    exportTracker.logNotFound(recordType, gOperationStatus);
                }
            } catch (Exception ex) {
                success = false;
                exportTracker.logExportFailure(recordType, String.join(", ", operationStatusList), ex);
            }
        }
        return success;
    }

    private Map<String, GOperationStatus> getExistingOperationStatusMap(List<GOperationStatus> operationStatusToExportList, List<String> businessUnitList) {
        List<String> operationStatuses = operationStatusToExportList.stream().map(GOperationStatus::getStatusCode).collect(Collectors.toList());
        List<GOperationStatus> existingOperationStatusList = gOperationStatusDAO.getOperationStatusList(operationStatuses, businessUnitList);
        Map<String, GOperationStatus> existingOperationStatusMap = new HashMap<>();
        if (!isNull(existingOperationStatusList)) {
            existingOperationStatusMap = ListUtils.listToMap(existingOperationStatusList, GOperationStatus::getStatusCode);
        }
        return existingOperationStatusMap;
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getgOperationStatusList())
                && !resultantMigrationDTO.getgOperationStatusList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                Map<String, GOperationStatus> existingOperationStatusMap = getExistingOperationStatusMap(resultantMigrationDTO.getgOperationStatusList(), businessUnitList);
                for (GOperationStatus gOperationStatus : resultantMigrationDTO.getgOperationStatusList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingOperationStatusMap.get(gOperationStatus.getStatusCode()) != null, importTracker);
                    RecordAndStatus<GOperationStatus> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getgOperationStatusMap(), getKey(gOperationStatus), gOperationStatus);
                    if (!isNull(operationType)) {
                        try {
                            gOperationStatus.setDateModified(currentDate);
                            gOperationStatus.setWhoModified(userInfo.getLoginId());
                            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                                GOperationStatus previousRecord = existingOperationStatusMap.get(gOperationStatus.getStatusCode());
                                gOperationStatus.setgOperationStatusPk(previousRecord.getgOperationStatusPk());
                                gOperationStatus.setRevision(previousRecord.getRevision() + 1);
                                gOperationStatus.setBusinessUnit(previousRecord.getBusinessUnit());
                            } else {
                                gOperationStatus.setgOperationStatusPk(0);
                                gOperationStatus.setRevision(1);
                                gOperationStatus.setBusinessUnit(userInfo.getBusinessUnit());
                            }
                            gOperationStatusDAO.saveOrUpdate(gOperationStatus);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                            importTracker.logSaveSuccessful(recordType, gOperationStatus.getStatusCode(), operationType);
                        } catch (Exception ex) {
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                            importTracker.logException(recordType, gOperationStatus.getStatusCode(), operationType, ex);
                        }
                    } else {
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        importTracker.logDuplicate(recordType, gOperationStatus.getStatusCode());
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }
}
