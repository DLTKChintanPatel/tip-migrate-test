// LINT_TAG 799C0CC6D9DAE362CA195A599CE76EAD31C4C398D3BA3ED64E40ED590252FBDD
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.domain.CaProcessReport;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service(value = "CaProcessReportMigrationService")
public class CaProcessReportMigrationService {
    final String recordType = "CA Process Report";

    @Autowired
    CorrectiveActionDAO correctiveActionDAO;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> reportTypes, List<String> businessUnitList) {
        boolean success = true;
        Set<String> filteredReportTypes = reportTypes.stream().filter(reportType -> !exportTracker.getCaProcessReportSet().contains(reportType)).collect(Collectors.toSet());
        if (!filteredReportTypes.isEmpty()) {
            try {
                List<CaProcessReport> caProcessReportList = correctiveActionDAO.getCaProcessReportListByReportTypes(new ArrayList<>(filteredReportTypes), businessUnitList);
                for (CaProcessReport caProcessReport : caProcessReportList) {
                    resultantMigrationDTO.getCaProcessReportList().add(caProcessReport);
                    exportTracker.getCaProcessReportSet().add(caProcessReport.getCaRptType());
                    filteredReportTypes.remove(caProcessReport.getCaRptType());

                    // TODO: Memo Texts Export
                }
                for (String reportType : filteredReportTypes) {
                    exportTracker.logExportFailure(recordType, reportType + ", CA", null);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(CA)", String.join(", ", filteredReportTypes), ex);
                success = false;
            }
        }
        return success;
    }
}
