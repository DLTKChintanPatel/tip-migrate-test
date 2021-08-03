// LINT_TAG 31C388B712FC0455905050961DF873509612D7033BAF4FFE59150433BFB0C4C2
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.ApqProcessReportDAO;
import com.tiptech.tipqadatamodel.domain.ApqProcessReport;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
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
                resultantMigrationDTO.getApqProcessReportList().addAll(apqProcessReportList);
                for (ApqProcessReport apqProcessReport : apqProcessReportList) {
                    getAndSetAllMemoTexts(apqProcessReport);
                    exportTracker.getApqProcessReportSet().add(apqProcessReport.getApqRptType());
                    filteredReportTypes.remove(apqProcessReport.getApqRptType());
                    exportTracker.logExportSuccess(recordType, apqProcessReport.getApqRptType());
                }
                for (String reportType : filteredReportTypes) {
                    exportTracker.logExportFailure(recordType, reportType, null);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", filteredReportTypes), ex);
                success = false;
            }
        }
        return success;
    }

    private void getAndSetAllMemoTexts(ApqProcessReport apqRpt) {
        apqRpt.setIntroText(memoService.getMemoTextHtml(apqRpt.getIntroMtsn(), "APQ", "A", apqRpt.getBusinessUnit()));
        apqRpt.setCloseText(memoService.getMemoTextHtml(apqRpt.getCloseMtsn(), "APQ", "A", apqRpt.getBusinessUnit()));
        apqRpt.setPageHeaderText(memoService.getMemoTextHtml(apqRpt.getPageHeaderMtsn(), "APQ", "A", apqRpt.getBusinessUnit()));
        apqRpt.setPageFooterText(memoService.getMemoTextHtml(apqRpt.getPageFooterMtsn(), "APQ", "A", apqRpt.getBusinessUnit()));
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
                RecordAndStatus<ApqProcessReport> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getApqProcessRptMap(), apqProcessReport.getApqRptType(), apqProcessReport);
                if (!isNull(operationType)) {
                    try {
                        saveOrUpdateApqProcessReport(apqProcessReport, operationType, existingReportMap);
                        importTracker.logSaveSuccessful(recordType, apqProcessReport.getApqRptType(), operationType);
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    } catch (Exception ex) {
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        importTracker.logException(recordType, apqProcessReport.getApqRptType(), operationType, ex);
                    }
                } else {
                    importTracker.logDuplicate(recordType, apqProcessReport.getApqRptType());
                    recordAndStatus.setRecord(existingReportMap.get(apqProcessReport.getApqRptType()));
                    recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                }
                importTracker.getRecordMapForImport().getApqProcessRptMap().put(apqProcessReport.getApqRptType(), recordAndStatus);
            }
        }
    }
}
