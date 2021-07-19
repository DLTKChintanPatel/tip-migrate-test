// LINT_TAG F794614E5B81113F74156449AA40E2D31EE59E4DDC661F405597F9694805659F
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GProcessCodesDAO;
import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service(value = "GProcessCodeMigrationService")
public class GProcessCodeMigrationService {
    final String recordType = "Process Code";

    @Autowired
    GProcessCodesDAO gProcessCodesDAO;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, String moduleType, Set<String> processCodes, List<String> businessUnitList) {
        boolean success = true;
        Set<String> filteredProcessCodes = processCodes.stream().filter(processCode -> !exportTracker.getProcessCodeSet().contains(processCode)).collect(Collectors.toSet());
        if (!filteredProcessCodes.isEmpty()) {
            try {
                List<GProcessCodes> gProcessCodesList = gProcessCodesDAO.getGProcessCodesList(new ArrayList<>(filteredProcessCodes), businessUnitList, null);
                for (GProcessCodes gProcessCodes : gProcessCodesList) {
                    resultantMigrationDTO.getgProcessCodesList().add(gProcessCodes);
                    exportTracker.getProcessCodeSet().add(gProcessCodes.getProcessCode());
                    filteredProcessCodes.remove(gProcessCodes.getProcessCode());
                }
                for (String processCode : filteredProcessCodes) {
                    exportTracker.logExportFailure(recordType, processCode + ", " + moduleType, null);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", filteredProcessCodes), ex);
                success = false;
            }
        }
        return success;
    }
}
