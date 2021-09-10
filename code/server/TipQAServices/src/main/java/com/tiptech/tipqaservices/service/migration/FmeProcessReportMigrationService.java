// LINT_TAG 59547F972EAAC9FED9118AEE5B898C9153AEB5850396366025E760B4C4213FA0
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.FmeProcessReportDAO;
import com.tiptech.tipqadatamodel.domain.FmeProcessReport;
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

@Service(value = "FmeProcessReportMigrationService")
public class FmeProcessReportMigrationService extends BaseMigrationService {
    final String recordType = "FME Process Report";
    final String ImportExportKeyForList = "fmeProcessReportList";

    @Autowired
    FmeProcessReportDAO fmeProcessReportDAO;

    @Autowired
    MemoService memoService;

    @Autowired
    UserInfo userInfo;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> types, List<String> businessUnitList) {
        Set<String> newTypes = types.stream().filter(x -> !exportTracker.getFmeProcessReportSet().contains(x) && !StringHelper.isNullorEmpty(x)).collect(Collectors.toSet());
        if (!newTypes.isEmpty()) {
            try {
                List<FmeProcessReport> fmeProcessReportList = fmeProcessReportDAO.getFmeProcessReportList(new ArrayList<>(newTypes), businessUnitList);
                exportTracker.getFmeProcessReportSet().addAll(newTypes);
                for (FmeProcessReport fmeProcessReport : fmeProcessReportList) {
                    getAndSetAllMemoTexts(fmeProcessReport);
                    resultantMigrationDTO.getFmeProcessReportList().add(fmeProcessReport);
                    newTypes.remove(fmeProcessReport.getFmeRptType());
                    exportTracker.logExportSuccess(recordType, fmeProcessReport.getFmeRptType());
                }
                for (String reportType : newTypes) {
                    exportTracker.logNotFound(recordType, reportType);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", newTypes), ex);
                throw ex;
            }
        }
    }

    private void getAndSetAllMemoTexts(FmeProcessReport report) {
        report.setIntroMtsnText(memoService.getMemoTextHtml(report.getIntroMtsn(), "FME", "A", report.getBusinessUnit()));
        report.setCloseMtsnText(memoService.getMemoTextHtml(report.getCloseMtsn(), "FME", "A", report.getBusinessUnit()));
        report.setPageFooterMtsnText(memoService.getMemoTextHtml(report.getPageHeaderMtsn(), "FME", "A", report.getBusinessUnit()));
        report.setPageFooterMtsnText(memoService.getMemoTextHtml(report.getPageFooterMtsn(), "FME", "A", report.getBusinessUnit()));
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getFmeProcessReportList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                Map<String, FmeProcessReport> existingReportMap = getExistingFMEProcessReportMap(resultantMigrationDTO.getFmeProcessReportList(), businessUnitList);

                for (FmeProcessReport fmeProcessReport : resultantMigrationDTO.getFmeProcessReportList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingReportMap.get(fmeProcessReport.getFmeRptType()) != null, importTracker);
                    RecordAndStatus<FmeProcessReport> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getFmeProcessReportMap(), fmeProcessReport.getFmeRptType(), fmeProcessReport);
                    if (!isNull(operationType)) {
                        try {
                            importFmeProcesReport(fmeProcessReport, operationType, existingReportMap);
                            importTracker.logSaveSuccessful(recordType, fmeProcessReport.getFmeRptType(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, fmeProcessReport.getFmeRptType(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, fmeProcessReport.getFmeRptType());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private Map<String, FmeProcessReport> getExistingFMEProcessReportMap(List<FmeProcessReport> fmeProcessReportList, List<String> businessUnitList) {
        List<String> reportTypes = fmeProcessReportList.stream().map(FmeProcessReport::getFmeRptType).collect(Collectors.toList());
        List<FmeProcessReport> existingReportList = fmeProcessReportDAO.getFmeProcessReportList(reportTypes, businessUnitList);
        Map<String, FmeProcessReport> existingReportMap = new HashMap<>();
        if (!isNull(existingReportList)) {
            existingReportMap = ListUtils.listToMap(existingReportList, FmeProcessReport::getFmeRptType);
        }
        return existingReportMap;
    }

    private void importFmeProcesReport(FmeProcessReport fmeProcessReport, ImportTracker.OPERATION_TYPE operationType,
                                      Map<String, FmeProcessReport> existingReportMap) throws IOException {

        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            FmeProcessReport previousRecord = existingReportMap.get(fmeProcessReport.getFmeRptType());
            fmeProcessReport.setFmeProcessReportPk(previousRecord.getFmeProcessReportPk());
            fmeProcessReport.setBusinessUnit(previousRecord.getBusinessUnit());
        } else {
            fmeProcessReport.setFmeProcessReportPk(0);
            fmeProcessReport.setBusinessUnit(userInfo.getBusinessUnit());
        }
        fmeProcessReport.setIntroMtsn(memoService.saveMemoHtml(
                "FME",
                fmeProcessReport.getBusinessUnit(),
                fmeProcessReport.getIntroMtsnText(),
                fmeProcessReport.getIntroMtsn())
        );
        fmeProcessReport.setCloseMtsn(memoService.saveMemoHtml(
                "FME",
                fmeProcessReport.getBusinessUnit(),
                fmeProcessReport.getCloseMtsnText(),
                fmeProcessReport.getCloseMtsn())
        );
        fmeProcessReport.setPageHeaderMtsn(memoService.saveMemoHtml(
                "FME",
                fmeProcessReport.getBusinessUnit(),
                fmeProcessReport.getPageHeaderMtsnText(),
                fmeProcessReport.getPageHeaderMtsn())
        );
        fmeProcessReport.setPageFooterMtsn(memoService.saveMemoHtml(
                "FME",
                fmeProcessReport.getBusinessUnit(),
                fmeProcessReport.getPageFooterMtsnText(),
                fmeProcessReport.getPageFooterMtsn())
        );
        fmeProcessReportDAO.saveOrUpdate(fmeProcessReport);
    }
}
