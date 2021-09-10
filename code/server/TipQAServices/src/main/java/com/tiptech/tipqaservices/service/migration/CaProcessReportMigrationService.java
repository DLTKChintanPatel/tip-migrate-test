// LINT_TAG 575D4FDED3A3E447AF35A8FA452C979FE24A044C3D86D4F439B750B8E75D9FE8
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.domain.CaProcessReport;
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

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> reportTypes, List<String> businessUnitList) {
        Set<String> filteredReportTypes = reportTypes.stream().filter(reportType -> !exportTracker.getCaProcessReportSet().contains(reportType)&& !StringHelper.isNullorEmpty(reportType)).collect(Collectors.toSet());
        if (!filteredReportTypes.isEmpty()) {
            try {
                List<CaProcessReport> caProcessReportList = correctiveActionDAO.getCaProcessReportListByReportTypes(new ArrayList<>(filteredReportTypes), businessUnitList);
                exportTracker.getCaProcessReportSet().addAll(filteredReportTypes);
                for (CaProcessReport caProcessReport : caProcessReportList) {
                    getAndSetAllMemoTexts(caProcessReport);
                    resultantMigrationDTO.getCaProcessReportList().add(caProcessReport);
                    filteredReportTypes.remove(caProcessReport.getCaRptType());
                    exportTracker.logExportSuccess(recordType, caProcessReport.getCaRptType());
                }
                for (String reportType : filteredReportTypes) {
                    exportTracker.logNotFound(recordType, reportType);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", filteredReportTypes), ex);
                throw ex;
            }
        }
    }

    private void getAndSetAllMemoTexts(CaProcessReport caProcessReport) {
        caProcessReport.setIntroText(memoService.getMemoTextHtml(caProcessReport.getIntroMtsn(), "CA", "A", caProcessReport.getBusinessUnit()));
        caProcessReport.setCloseText(memoService.getMemoTextHtml(caProcessReport.getCloseMtsn(), "CA", "A", caProcessReport.getBusinessUnit()));
        caProcessReport.setPageHeaderText(memoService.getMemoTextHtml(caProcessReport.getPageHeaderMtsn(), "CA", "A", caProcessReport.getBusinessUnit()));
        caProcessReport.setPageFooterText(memoService.getMemoTextHtml(caProcessReport.getPageFooterMtsn(), "CA", "A", caProcessReport.getBusinessUnit()));
    }

    private Map<String, CaProcessReport> getExistingCaProcessReportMap(List<CaProcessReport> caProcessReportToExport, List<String> businessUnitList) {
        List<String> reportTypes = caProcessReportToExport.stream().map(CaProcessReport::getCaRptType).collect(Collectors.toList());
        List<CaProcessReport> existingReportList = correctiveActionDAO.getCaProcessReportListByReportTypes(reportTypes, businessUnitList);
        Map<String, CaProcessReport> existingReportMap = new HashMap<>();
        if (!isNull(existingReportList)) {
            existingReportMap = ListUtils.listToMap(existingReportList, CaProcessReport::getCaRptType);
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
            try {
                Map<String, CaProcessReport> existingReportMap = getExistingCaProcessReportMap(resultantMigrationDTO.getCaProcessReportList(), businessUnitList);
                for (CaProcessReport caProcessReport : resultantMigrationDTO.getCaProcessReportList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingReportMap.get(caProcessReport.getCaRptType()) != null, importTracker);
                    RecordAndStatus<CaProcessReport> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getCaProcessReportMap(), caProcessReport.getCaRptType(), caProcessReport);
                    if (!isNull(operationType)) {
                        try {
                            saveOrUpdateCaProcessReport(caProcessReport, operationType, existingReportMap);
                            importTracker.logSaveSuccessful(recordType, caProcessReport.getCaRptType(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, caProcessReport.getCaRptType(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, caProcessReport.getCaRptType());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }
}
