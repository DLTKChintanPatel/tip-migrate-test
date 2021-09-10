// LINT_TAG CE695836C98EC40FAC2663E0DFDA340A3848708B417AA45A6BE8205339B66C9C
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.DefectLocationDAO;
import com.tiptech.tipqadatamodel.domain.GDefectLocation;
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

@Service(value = "GDefectLocationMigrationService")
public class GDefectLocationMigrationService extends BaseMigrationService {
    final String recordType = "Defect Location";
    final String ImportExportKeyForList = "gDefectLocationList";

    @Autowired
    DefectLocationDAO defectLocationDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, String moduleType, Set<String> defectLocations, List<String> businessUnitList) {
        boolean success = true;
        Set<String> filteredDefectLocations = defectLocations.stream().filter(defectLocation -> !exportTracker.getDefectLocationSet().contains(defectLocation) && !StringHelper.isNullorEmpty(defectLocation)).collect(Collectors.toSet());
        if (!filteredDefectLocations.isEmpty()) {
            try {
                List<GDefectLocation> gDefectLocationList = defectLocationDAO.getGDefectLocationList(new ArrayList<>(filteredDefectLocations), businessUnitList, null);
                exportTracker.getDefectLocationSet().addAll(filteredDefectLocations);
                for (GDefectLocation gDefectLocation : gDefectLocationList) {
                    resultantMigrationDTO.getgDefectLocationList().add(gDefectLocation);
                    filteredDefectLocations.remove(gDefectLocation.getDefectLocation());
                    exportTracker.logExportSuccess(recordType, gDefectLocation.getDefectLocation() + ", " + moduleType);
                }
                for (String defectLocation : filteredDefectLocations) {
                    exportTracker.logNotFound(recordType, defectLocation + ", " + moduleType);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", filteredDefectLocations), ex);
                throw ex;
            }
        }
        return success;
    }

    private Map<String, GDefectLocation> getExistingDefectLocationMap(List<GDefectLocation> defectLocationsToExportList, List<String> businessUnitList) {
        List<String> defectLocations = defectLocationsToExportList.stream().map(GDefectLocation::getDefectLocation).collect(Collectors.toList());
        List<GDefectLocation> existingDefectLocationList = defectLocationDAO.getGDefectLocationList(defectLocations, businessUnitList, null);
        Map<String, GDefectLocation> existingDefectLocationMap = new HashMap<>();
        if (!isNull(existingDefectLocationList)) {
            existingDefectLocationMap = ListUtils.listToMap(existingDefectLocationList, GDefectLocation::getDefectLocation);
        }
        return existingDefectLocationMap;
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getgDefectLocationList())
                && !resultantMigrationDTO.getgDefectLocationList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                Map<String, GDefectLocation> existingDefectLocationMap = getExistingDefectLocationMap(resultantMigrationDTO.getgDefectLocationList(), businessUnitList);
                for (GDefectLocation gDefectLocation : resultantMigrationDTO.getgDefectLocationList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingDefectLocationMap.get(gDefectLocation.getDefectLocation()) != null, importTracker);
                    RecordAndStatus<GDefectLocation> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getDefectLocationMap(), gDefectLocation.getDefectLocation(), gDefectLocation);
                    if (!isNull(operationType)) {
                        try {
                            gDefectLocation.setDateRevised(currentDate);
                            gDefectLocation.setRevisedBy(userInfo.getLoginId());
                            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                                GDefectLocation previousRecord = existingDefectLocationMap.get(gDefectLocation.getDefectLocation());
                                gDefectLocation.setGDefectLocationPk(previousRecord.getGDefectLocationPk());
                                gDefectLocation.setBusinessUnit(previousRecord.getBusinessUnit());
                            } else {
                                gDefectLocation.setGDefectLocationPk(0);
                                gDefectLocation.setBusinessUnit(userInfo.getBusinessUnit());
                            }
                            defectLocationDAO.saveOrUpdate(gDefectLocation);
                            importTracker.logSaveSuccessful(recordType, gDefectLocation.getDefectLocation(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, gDefectLocation.getDefectLocation(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, gDefectLocation.getDefectLocation());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }
}
