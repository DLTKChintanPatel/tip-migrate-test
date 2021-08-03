// LINT_TAG 3697711097BF0E411BEA1067A4BE6B9C632FAC8050CB78A8FC8046C1B5E8FFDB
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;
import java.util.Set;

@Service(value = "CaTypeMigrationService")
public class CaTypeMigrationService extends BaseMigrationService {
    final String recordType = "CA Type";
    final String ImportExportKeyForList = "caTypeList";
    final List<String> screensForUILayout = Arrays.asList(
            "caIdentification",
            "caCauseCorrectiveAction",
            "caDiscrepancy",
            "caFollowUp",
            "caClosure");


    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> apqTypes, List<String> businessUnitList) {

    }
}
