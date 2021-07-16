package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GOperationStatusDAO;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service(value = "GOperationStatusMigrationService")
public class GOperationStatusMigrationService {
    final String ImportExportKeyForList = "gOperationStatusList";
    final String recordType = "Operation Status";

    @Autowired
    GOperationStatusDAO gOperationStatusDAO;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker resultantExportSet, ExportTracker exportTracker, String moduleType, Set<String> operationStatusList, List<String> businessUnitList) {
        boolean success = true;
        operationStatusList = operationStatusList.stream().filter(operationStatus -> !resultantExportSet.getgOperationStatusSet().contains(operationStatus)).collect(Collectors.toSet());
        if(!operationStatusList.isEmpty()) {
            try {
                List<GOperationStatus> gOperationStatusObjList = gOperationStatusDAO.getOperationStatusList(new ArrayList<>(operationStatusList), businessUnitList);

                for (GOperationStatus gOperationStatus : gOperationStatusObjList) {
                    resultantMigrationDTO.getgOperationStatusList().add(gOperationStatus);
                    resultantExportSet.getgOperationStatusSet().add(gOperationStatus.getStatusCode());
                    operationStatusList.remove(gOperationStatus);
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
}
