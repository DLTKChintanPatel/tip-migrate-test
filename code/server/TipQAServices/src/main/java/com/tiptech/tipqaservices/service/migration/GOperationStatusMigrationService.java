// LINT_TAG 75D404B08067076C5160B7F89ED9FB49648DB1653DB4174A5799DFCD1D139C1B
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GOperationStatusDAO;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.function.Function;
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

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker resultantExportSet, ExportTracker exportTracker, String moduleType, Set<String> operationStatusList, List<String> businessUnitList) {
        boolean success = true;
        operationStatusList = operationStatusList.stream().filter(operationStatus -> !resultantExportSet.getgOperationStatusSet().contains(operationStatus)).collect(Collectors.toSet());
        if(!operationStatusList.isEmpty()) {
            try {
                List<GOperationStatus> gOperationStatusObjList = gOperationStatusDAO.getOperationStatusList(new ArrayList<>(operationStatusList), businessUnitList);

                for (GOperationStatus gOperationStatus : gOperationStatusObjList) {
                    resultantMigrationDTO.getgOperationStatusList().add(gOperationStatus);
                    resultantExportSet.getgOperationStatusSet().add(gOperationStatus.getStatusCode());
                    operationStatusList.remove(gOperationStatus.getStatusCode());
                    exportTracker.logExportSuccess(recordType, gOperationStatus.getStatusCode() + ", " + moduleType);
                }

                for (String gOperationStatus : operationStatusList) {
                    exportTracker.logExportFailure(recordType, gOperationStatus + ", " + moduleType, null);
                }
            } catch (Exception ex) {
                success = false;
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", operationStatusList), ex);
            }
        }
        return success;
    }

    private Map<String, GOperationStatus> getExistingOperationStatusMap(List<GOperationStatus> operationStatusToExportList, List<String> businessUnitList) {
        List<String> operationStatuses = operationStatusToExportList.stream().map(GOperationStatus::getStatusCode).collect(Collectors.toList());
        List<GOperationStatus> existingOperationStatusList = gOperationStatusDAO.getOperationStatusList(operationStatuses, businessUnitList);
        Map<String, GOperationStatus> existingOperationStatusMap = new HashMap<>();
        if (!isNull(existingOperationStatusList)) {
            existingOperationStatusMap = existingOperationStatusList.stream().collect(Collectors.toMap(GOperationStatus::getStatusCode, Function.identity()));
        }
        return existingOperationStatusMap;
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getgOperationStatusList())
                && !resultantMigrationDTO.getgOperationStatusList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            Date currentDate = dateUtils.getCurrentDBDate();
            Map<String, GOperationStatus> existingOperationStatusMap = getExistingOperationStatusMap(resultantMigrationDTO.getgOperationStatusList(), businessUnitList);
            for (GOperationStatus gOperationStatus : resultantMigrationDTO.getgOperationStatusList()) {
                ImportTracker.OPERATION_TYPE operationType = getOperationType(existingOperationStatusMap.get(gOperationStatus.getStatusCode()) != null, importTracker);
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
                        importTracker.logSaveSuccessful(recordType, gOperationStatus.getStatusCode(), operationType);
                    } catch (Exception ex) {
                        importTracker.logException(recordType, gOperationStatus.getStatusCode(), operationType, ex);
                    }
                }
            }
        }
    }
}
