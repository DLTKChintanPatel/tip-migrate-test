// LINT_TAG 12B290E093DF6AD2B19F730366FBFE567B0F009D258762CF6F0C71D7B41CD20F
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.ApqProcessReportDAO;
import com.tiptech.tipqadatamodel.domain.ApqProcessReport;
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

@Service(value = "ApqProcessReportMigrationService")
public class ApqProcessReportMigrationService {
    final String recordType = "APQ Process Report";

    @Autowired
    private ApqProcessReportDAO apqProcessReportDAO;

    @Autowired
    private MemoService memoService;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> reportTypes, List<String> businessUnitList) {
        boolean success = true;
        Set<String> filteredReportTypes = reportTypes.stream().filter(reportType -> !exportTracker.getApqProcessReportSet().contains(reportType)).collect(Collectors.toSet());
        if (!filteredReportTypes.isEmpty()) {
            try {
                List<ApqProcessReport> apqProcessReportList = apqProcessReportDAO.getApqProcessReportListByReportTypes(new ArrayList<>(filteredReportTypes), businessUnitList);
                for (ApqProcessReport apqProcessReport : apqProcessReportList) {
                    getAndSetAllMemoTexts(apqProcessReport);
                    resultantMigrationDTO.getApqProcessReportList().add(apqProcessReport);
                    exportTracker.getApqProcessReportSet().add(apqProcessReport.getApqRptType());
                    filteredReportTypes.remove(apqProcessReport.getApqRptType());
                }
                for (String reportType : filteredReportTypes) {
                    exportTracker.logExportFailure(recordType, reportType + ", APQ", null);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(APQ)", String.join(", ", filteredReportTypes), ex);
                success = false;
            }
        }
        return success;
    }

    private void getAndSetAllMemoTexts(ApqProcessReport apqProcessReport) {
        if (apqProcessReport.getIntroMtsn() > 0) {
            MemoResponseDTO resp = memoService.getMemoText(new MemoRequestDTO("APQ", "A", apqProcessReport.getIntroMtsn()), apqProcessReport.getBusinessUnit());
            apqProcessReport.setIntroText(resp.getMemoHtml());
        }
        if (apqProcessReport.getCloseMtsn() > 0) {
            MemoResponseDTO resp = memoService.getMemoText(new MemoRequestDTO("APQ", "A", apqProcessReport.getCloseMtsn()), apqProcessReport.getBusinessUnit());
            apqProcessReport.setCloseText(resp.getMemoHtml());
        }
        if (apqProcessReport.getPageHeaderMtsn() > 0) {
            MemoResponseDTO resp = memoService.getMemoText(new MemoRequestDTO("APQ", "A", apqProcessReport.getPageHeaderMtsn()), apqProcessReport.getBusinessUnit());
            apqProcessReport.setPageHeaderText(resp.getMemoHtml());
        }
        if (apqProcessReport.getPageFooterMtsn() > 0) {
            MemoResponseDTO resp = memoService.getMemoText(new MemoRequestDTO("APQ", "A", apqProcessReport.getPageFooterMtsn()), apqProcessReport.getBusinessUnit());
            apqProcessReport.setPageFooterText(resp.getMemoHtml());
        }
    }
}
