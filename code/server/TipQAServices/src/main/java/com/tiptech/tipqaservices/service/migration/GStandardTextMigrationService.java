// LINT_TAG F7F6C48F070D9718FD0686409256386B7845DBBAA7FA7A905A3E1B8E13B593AE
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GStandardTextDAO;
import com.tiptech.tipqadatamodel.domain.GStandardText;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service(value = "GStandardTextMigrationService")
public class GStandardTextMigrationService {
    final String recordType = "Standard Text";

    @Autowired
    GStandardTextDAO gStandardTextDAO;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, String moduleType, Set<String> descriptions, List<String> businessUnitList) {
        boolean success = true;
        Set<String> filteredDescriptions = descriptions.stream().filter(description -> !exportTracker.getStandardTextDescriptionSet().contains(description)).collect(Collectors.toSet());
        if (!filteredDescriptions.isEmpty()) {
            try {
                List<GStandardText> gStandardTextList = gStandardTextDAO.getGStandardTextList(new ArrayList<>(filteredDescriptions), businessUnitList, null);
                for (GStandardText gStandardText : gStandardTextList) {
                    resultantMigrationDTO.getgStandardTextList().add(gStandardText);
                    exportTracker.getStandardTextDescriptionSet().add(gStandardText.getShortDesc());
                    filteredDescriptions.remove(gStandardText.getShortDesc());
                }
                for (String description : filteredDescriptions) {
                    exportTracker.logExportFailure(recordType, description + ", " + moduleType, null);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", filteredDescriptions), ex);
                success = false;
            }
        }
        return success;
    }
}
