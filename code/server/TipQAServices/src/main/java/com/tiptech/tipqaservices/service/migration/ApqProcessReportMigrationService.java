// LINT_TAG 2A512BFA32AA6D9F7F24E5CDC01F9C2A59FB9A2C12528F6225046989B4A8766A
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.ApqProcessReportDAO;
import com.tiptech.tipqadatamodel.domain.ApqProcessReport;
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

@Service(value = "ApqProcessReportMigrationService")
public class ApqProcessReportMigrationService extends BaseMigrationService {
    final String recordType = "APQ Process Report";
    final String ImportExportKeyForList = "apqProcessReportList";

    @Autowired
    private ApqProcessReportDAO apqProcessReportDAO;

    @Autowired
    private MemoService memoService;

    @Autowired
    private UserInfo userInfo;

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
                    exportTracker.logExportSuccess(recordType, apqProcessReport.getApqRptType() + ", APQ");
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

    private Map<String, ApqProcessReport> getExistingApqProcessReportMap(List<ApqProcessReport> apqProcessReportToExport, List<String> businessUnitList) {
        List<String> reportTypes = apqProcessReportToExport.stream().map(ApqProcessReport::getApqRptType).collect(Collectors.toList());
        List<ApqProcessReport> existingReportList = apqProcessReportDAO.getApqProcessReportListByReportTypes(reportTypes, businessUnitList);
        Map<String, ApqProcessReport> existingReportMap = new HashMap<>();
        if (!isNull(existingReportList)) {
            existingReportMap = existingReportList.stream().collect(Collectors.toMap(ApqProcessReport::getApqRptType, Function.identity()));
        }
        return existingReportMap;
    }

    private void saveOrUpdateApqProcessReport(ApqProcessReport apqProcessReport,
                                              ImportTracker.OPERATION_TYPE operationType,
                                              Map<String, ApqProcessReport> existingReportMap) throws IOException, IOException {

        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            ApqProcessReport previousRecord = existingReportMap.get(apqProcessReport.getApqRptType());
            apqProcessReport.setApqProcessReportPk(previousRecord.getApqProcessReportPk());
            apqProcessReport.setBusinessUnit(previousRecord.getBusinessUnit());
        } else {
            apqProcessReport.setApqProcessReportPk(0);
            apqProcessReport.setBusinessUnit(userInfo.getBusinessUnit());
        }

        apqProcessReport.setIntroMtsn(memoService.saveMemoHtml(
                "APQ",
                apqProcessReport.getBusinessUnit(),
                apqProcessReport.getIntroText(),
                apqProcessReport.getIntroMtsn()));

        apqProcessReport.setCloseMtsn(memoService.saveMemoHtml(
                "APQ",
                apqProcessReport.getBusinessUnit(),
                apqProcessReport.getCloseText(),
                apqProcessReport.getCloseMtsn()));

        apqProcessReport.setPageHeaderMtsn(memoService.saveMemoHtml(
                "APQ",
                apqProcessReport.getBusinessUnit(),
                apqProcessReport.getPageHeaderText(),
                apqProcessReport.getPageHeaderMtsn()));

        apqProcessReport.setPageFooterMtsn(memoService.saveMemoHtml(
                "APQ",
                apqProcessReport.getBusinessUnit(),
                apqProcessReport.getPageFooterText(),
                apqProcessReport.getPageFooterMtsn()));

        apqProcessReportDAO.saveOrUpdate(apqProcessReport);
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getApqProcessReportList())
                && !resultantMigrationDTO.getApqProcessReportList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            Map<String, ApqProcessReport> existingReportMap = getExistingApqProcessReportMap(resultantMigrationDTO.getApqProcessReportList(), businessUnitList);
            for (ApqProcessReport apqProcessReport : resultantMigrationDTO.getApqProcessReportList()) {
                ImportTracker.OPERATION_TYPE operationType = getOperationType(existingReportMap.get(apqProcessReport.getApqRptType()) != null, importTracker);
                if (!isNull(operationType)) {
                    try {
                        saveOrUpdateApqProcessReport(apqProcessReport, operationType, existingReportMap);
                        importTracker.logSaveSuccessful(recordType, apqProcessReport.getApqRptType(), operationType);
                    } catch (Exception ex) {
                        importTracker.logException(recordType, apqProcessReport.getApqRptType(), operationType, ex);
                    }
                }
            }
        }
    }
}
