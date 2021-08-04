// LINT_TAG 67CCD5A79A6368B5DD909B254A9509E44515255F61065270DF0FFE6757216354
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.domain.CaProcessReport;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.service.MemoService;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "CaProcessReportMigrationService")
public class CaProcessReportMigrationService extends BaseMigrationService {
    final String recordType = "CA Process Report";
    final String ImportExportKeyForList = "caProcessReportList";

    @Autowired
    private CorrectiveActionDAO correctiveActionDAO;

    @Autowired
    private MemoService memoService;

    @Autowired
    private UserInfo userInfo;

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
                    exportTracker.logExportSuccess(recordType, caProcessReport.getCaRptType() + ", CA");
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

    private Map<String, CaProcessReport> getExistingCaProcessReportMap(List<CaProcessReport> caProcessReportToExport, List<String> businessUnitList) {
        List<String> reportTypes = caProcessReportToExport.stream().map(CaProcessReport::getCaRptType).collect(Collectors.toList());
        List<CaProcessReport> existingReportList = correctiveActionDAO.getCaProcessReportListByReportTypes(reportTypes, businessUnitList);
        Map<String, CaProcessReport> existingReportMap = new HashMap<>();
        if (!isNull(existingReportList)) {
            existingReportMap = existingReportList.stream().collect(Collectors.toMap(CaProcessReport::getCaRptType, Function.identity()));
        }
        return existingReportMap;
    }

    private void saveOrUpdateCaProcessReport(CaProcessReport caProcessReport,
                                             ImportTracker.OPERATION_TYPE operationType,
                                             Map<String, CaProcessReport> existingReportMap) throws IOException {

        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            CaProcessReport previousRecord = existingReportMap.get(caProcessReport.getCaRptType());
            caProcessReport.setCaProcessReportPk(previousRecord.getCaProcessReportPk());
            caProcessReport.setBusinessUnit(previousRecord.getBusinessUnit());
        } else {
            caProcessReport.setCaProcessReportPk(0);
            caProcessReport.setBusinessUnit(userInfo.getBusinessUnit());
        }

        caProcessReport.setIntroMtsn(memoService.saveMemoHtml(
                "CA",
                caProcessReport.getBusinessUnit(),
                caProcessReport.getIntroText(),
                caProcessReport.getIntroMtsn()));

        caProcessReport.setCloseMtsn(memoService.saveMemoHtml(
                "CA",
                caProcessReport.getBusinessUnit(),
                caProcessReport.getCloseText(),
                caProcessReport.getCloseMtsn()));

        caProcessReport.setPageHeaderMtsn(memoService.saveMemoHtml(
                "CA",
                caProcessReport.getBusinessUnit(),
                caProcessReport.getPageHeaderText(),
                caProcessReport.getPageHeaderMtsn()));

        caProcessReport.setPageFooterMtsn(memoService.saveMemoHtml(
                "CA",
                caProcessReport.getBusinessUnit(),
                caProcessReport.getPageFooterText(),
                caProcessReport.getPageFooterMtsn()));

        correctiveActionDAO.saveOrUpdate(caProcessReport);
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getCaProcessReportList())
                && !resultantMigrationDTO.getCaProcessReportList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            Map<String, CaProcessReport> existingReportMap = getExistingCaProcessReportMap(resultantMigrationDTO.getCaProcessReportList(), businessUnitList);
            for (CaProcessReport caProcessReport : resultantMigrationDTO.getCaProcessReportList()) {
                ImportTracker.OPERATION_TYPE operationType = getOperationType(existingReportMap.get(caProcessReport.getCaRptType()) != null, importTracker);
                if (!isNull(operationType)) {
                    try {
                        saveOrUpdateCaProcessReport(caProcessReport, operationType, existingReportMap);
                        importTracker.logSaveSuccessful(recordType, caProcessReport.getCaRptType(), operationType);
                    } catch (Exception ex) {
                        importTracker.logException(recordType, caProcessReport.getCaRptType(), operationType, ex);
                    }
                }
            }
        }
    }
}
