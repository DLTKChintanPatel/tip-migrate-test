// LINT_TAG 1C5D2D098F954FD374A6A47681BD7C7948A835968B56784B76F0699B6B6AF62E
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.ApqProcessReportDAO;
import com.tiptech.tipqadatamodel.domain.ApqProcessReport;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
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
        Set<String> filteredReportTypes = reportTypes.stream().filter(reportType -> !exportTracker.getApqProcessReportSet().contains(reportType) && !StringHelper.isNullorEmpty(reportType)).collect(Collectors.toSet());
        if (!filteredReportTypes.isEmpty()) {
            try {
                List<ApqProcessReport> apqProcessReportList = apqProcessReportDAO.getApqProcessReportListByReportTypes(new ArrayList<>(filteredReportTypes), businessUnitList);
                exportTracker.getApqProcessReportSet().addAll(filteredReportTypes);
                for (ApqProcessReport apqProcessReport : apqProcessReportList) {
                    getAndSetAllMemoTexts(apqProcessReport);
                    resultantMigrationDTO.getApqProcessReportList().add(apqProcessReport);
                    filteredReportTypes.remove(apqProcessReport.getApqRptType());
                    exportTracker.logExportSuccess(recordType, apqProcessReport.getApqRptType());
                }
                for (String reportType : filteredReportTypes) {
                    exportTracker.logNotFound(recordType, reportType);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", filteredReportTypes), ex);
                throw ex;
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
            existingReportMap = ListUtils.listToMap(existingReportList, ApqProcessReport::getApqRptType);
        }
        return existingReportMap;
    }

    private void saveOrUpdateApqProcessReport(ApqProcessReport apqProcessReport,
                                              ImportTracker.OPERATION_TYPE operationType,
                                              Map<String, ApqProcessReport> existingReportMap) throws IOException {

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
            try {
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
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }
}
