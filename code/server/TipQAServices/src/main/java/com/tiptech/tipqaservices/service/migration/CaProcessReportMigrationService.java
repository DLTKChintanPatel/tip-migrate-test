// LINT_TAG BADB0AB965B4E06B36015309D978CAA1F6014E058D7A53399CC913B192AA54A4
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.domain.CaProcessReport;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.service.MemoService;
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
    private CorrectiveActionDAO correctiveActionDAO;

    @Autowired
    private MemoService memoService;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> reportTypes, List<String> businessUnitList) {
        boolean success = true;
        Set<String> filteredReportTypes = reportTypes.stream().filter(reportType -> !exportTracker.getCaProcessReportSet().contains(reportType)).collect(Collectors.toSet());
        if (!filteredReportTypes.isEmpty()) {
            try {
                List<CaProcessReport> caProcessReportList = correctiveActionDAO.getCaProcessReportListByReportTypes(new ArrayList<>(filteredReportTypes), businessUnitList);
                for (CaProcessReport caProcessReport : caProcessReportList) {
                    getAndSetAllMemoTexts(caProcessReport);
                    resultantMigrationDTO.getCaProcessReportList().add(caProcessReport);
                    exportTracker.getCaProcessReportSet().add(caProcessReport.getCaRptType());
                    filteredReportTypes.remove(caProcessReport.getCaRptType());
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

    private void getAndSetAllMemoTexts(CaProcessReport caProcessReport) {
        if (caProcessReport.getIntroMtsn() > 0) {
            MemoResponseDTO resp = memoService.getMemoText(new MemoRequestDTO("CA", "A", caProcessReport.getIntroMtsn()), caProcessReport.getBusinessUnit());
            caProcessReport.setIntroText(resp.getMemoHtml());
        }
        if (caProcessReport.getCloseMtsn() > 0) {
            MemoResponseDTO resp = memoService.getMemoText(new MemoRequestDTO("CA", "A", caProcessReport.getCloseMtsn()), caProcessReport.getBusinessUnit());
            caProcessReport.setCloseText(resp.getMemoHtml());
        }
        if (caProcessReport.getPageHeaderMtsn() > 0) {
            MemoResponseDTO resp = memoService.getMemoText(new MemoRequestDTO("CA", "A", caProcessReport.getPageHeaderMtsn()), caProcessReport.getBusinessUnit());
            caProcessReport.setPageHeaderText(resp.getMemoHtml());
        }
        if (caProcessReport.getPageFooterMtsn() > 0) {
            MemoResponseDTO resp = memoService.getMemoText(new MemoRequestDTO("CA", "A", caProcessReport.getPageFooterMtsn()), caProcessReport.getBusinessUnit());
            caProcessReport.setPageFooterText(resp.getMemoHtml());
        }
    }
}
