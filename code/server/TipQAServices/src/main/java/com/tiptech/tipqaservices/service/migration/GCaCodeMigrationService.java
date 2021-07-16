// LINT_TAG A065D9CFC993BBB1BF95C8E7AA84A7D73AD6693842688BF6550C8C5D6BEAB1FC
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GCaCodeDAO;
import com.tiptech.tipqadatamodel.domain.GCaCode;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service(value = "GCaCodeMigrationService")
public class GCaCodeMigrationService {
    final String recordType = "Correct Code";

    @Autowired
    GCaCodeDAO gCaCodeDAO;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, String moduleType, Set<String> correctCodes, List<String> businessUnitList) {
        boolean success = true;
        Set<String> filteredCorrectCodes = correctCodes.stream().filter(correctCode -> !exportTracker.getCorrectCodeSet().contains(correctCode)).collect(Collectors.toSet());
        if (!filteredCorrectCodes.isEmpty()) {
            try {
                List<GCaCode> gCaCodeList = gCaCodeDAO.getGCaCodeList(new ArrayList<>(filteredCorrectCodes), businessUnitList, null);
                for (GCaCode gCaCode : gCaCodeList) {
                    resultantMigrationDTO.getgCaCodeList().add(gCaCode);
                    exportTracker.getCorrectCodeSet().add(gCaCode.getCorrectCode());
                    filteredCorrectCodes.remove(gCaCode.getCorrectCode());
                }
                for (String correctCode : filteredCorrectCodes) {
                    exportTracker.logExportFailure(recordType, correctCode + ", " + moduleType, null);
                }
            }
            catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", filteredCorrectCodes), ex);
                success = false;
            }
        }
        return success;
    }
}
