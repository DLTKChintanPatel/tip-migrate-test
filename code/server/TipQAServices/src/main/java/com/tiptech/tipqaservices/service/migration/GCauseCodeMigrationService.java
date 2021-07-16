// LINT_TAG 852D0A982867AFCD86631915B85B15AD5CB9F95CF38DEA29FA6B26CAEFFBBBE2
package com.tiptech.tipqaservices.service.migration;

import org.springframework.stereotype.Service;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.dao.GCauseCodesDAO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import org.springframework.beans.factory.annotation.Autowired;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service(value = "GCauseCodeMigrationService")
public class GCauseCodeMigrationService {
    final String recordType = "Cause Code";

    @Autowired
    GCauseCodesDAO gCauseCodesDAO;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, String moduleType, Set<String> causeCodes, List<String> businessUnitList) {
        boolean success = true;
        Set<String> filteredCauseCodes = causeCodes.stream().filter(causeCode -> !exportTracker.getCauseCodeSet().contains(causeCode)).collect(Collectors.toSet());
        if (!filteredCauseCodes.isEmpty()) {
            try {
                List<GCauseCodes> gCauseCodesList = gCauseCodesDAO.getGCauseCodesList(new ArrayList<>(filteredCauseCodes), businessUnitList, null);
                for (GCauseCodes gCauseCodes : gCauseCodesList) {
                    resultantMigrationDTO.getgCauseCodesList().add(gCauseCodes);
                    exportTracker.getCauseCodeSet().add(gCauseCodes.getCauseCode());
                    filteredCauseCodes.remove(gCauseCodes.getCauseCode());
                }
                for (String causeCode : filteredCauseCodes) {
                    exportTracker.logExportFailure(recordType, causeCode + ", " + moduleType, null);
                }
            }
            catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", filteredCauseCodes), ex);
                success = false;
            }
        }
        return success;
    }
}
