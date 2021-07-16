// LINT_TAG 3C7C669375339F37C6C56C73E8997732668B60DED4F5339E21BBAB11F9452D69
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.DefectLocationDAO;
import com.tiptech.tipqadatamodel.domain.GDefectLocation;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service(value = "GDefectLocationMigrationService")
public class GDefectLocationMigrationService {
    final String recordType = "Defect Location";

    @Autowired
    DefectLocationDAO defectLocationDAO;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, String moduleType, Set<String> defectLocations, List<String> businessUnitList) {
        boolean success = true;
        Set<String> filteredDefectLocations = defectLocations.stream().filter(defectLocation -> !exportTracker.getDefectLocationSet().contains(defectLocation)).collect(Collectors.toSet());
        if (!filteredDefectLocations.isEmpty()) {
            try {
                List<GDefectLocation> gDefectLocationList = defectLocationDAO.getGDefectLocationList(new ArrayList<>(filteredDefectLocations), businessUnitList, null);
                for (GDefectLocation gDefectLocation : gDefectLocationList) {
                    resultantMigrationDTO.getgDefectLocationList().add(gDefectLocation);
                    exportTracker.getDefectLocationSet().add(gDefectLocation.getDefectLocation());
                    filteredDefectLocations.remove(gDefectLocation.getDefectLocation());
                }
                for (String defectLocation : filteredDefectLocations) {
                    exportTracker.logExportFailure(recordType, defectLocation + ", " + moduleType, null);
                }
            }
            catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", filteredDefectLocations), ex);
                success = false;
            }
        }
        return success;
    }
}
