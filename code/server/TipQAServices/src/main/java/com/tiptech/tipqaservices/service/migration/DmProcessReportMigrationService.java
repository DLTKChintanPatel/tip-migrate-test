// LINT_TAG 8B1C9B23D39CE710D86350496C88331FED11B3FF438037A906AB29FCF8A080BA
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.DmProcessReportDAO;
import com.tiptech.tipqadatamodel.domain.DmProcessReport;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service(value = "DmProcessReportMigrationService")
public class DmProcessReportMigrationService {
    @Autowired
    DmProcessReportDAO dmProcessReportDAO;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                 List<String> dmProcessReportHeaderSet, List<String> businessUnitList) {
        boolean isSuccess = true;
        if (dmProcessReportHeaderSet.isEmpty()) {
            return isSuccess;
        }

        List<String> newDmProcessReportHeaderSet = dmProcessReportHeaderSet.stream()
                .filter(item -> !exportTracker.getDmProcessReportHeaderSet().contains(item))
                .collect(Collectors.toList());

        exportTracker.getDmProcessReportHeaderSet().addAll(newDmProcessReportHeaderSet);
        try {
            // TODO: attachments and comments
            List<DmProcessReport> dmProcessReports = dmProcessReportDAO.getDmProcessReportList(newDmProcessReportHeaderSet, businessUnitList);
            resultantMigrationDTO.setDmProcessReportList(dmProcessReports);
        } catch (Exception ex) {
            ex.printStackTrace();
            isSuccess = false;
        }
        return  isSuccess;
    }
}
