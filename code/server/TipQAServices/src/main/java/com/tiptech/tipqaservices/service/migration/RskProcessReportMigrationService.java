// LINT_TAG 6DDEC1E73A2E65EEFBFD4494584756D6DF49765AA64B756BD3AF4AF48FB8AAE5
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.RskProcessReportDAO;
import com.tiptech.tipqadatamodel.domain.RskProcessReport;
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

@Service(value = "RskProcessReportMigrationService")
public class RskProcessReportMigrationService extends BaseMigrationService {
    final String recordType = "RSK Process Report";
    final String ImportExportKeyForList = "rskProcessReportList";

    @Autowired
    RskProcessReportDAO rskProcessReportDAO;

    @Autowired
    MemoService memoService;

    @Autowired
    UserInfo userInfo;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> types, List<String> businessUnitList) {
        Set<String> newTypes = types.stream().filter(x -> !exportTracker.getRskProcessReportSet().contains(x) && !StringHelper.isNullorEmpty(x)).collect(Collectors.toSet());
        if (!newTypes.isEmpty()) {
            try {
                List<RskProcessReport> rskProcessReportList = rskProcessReportDAO.getRskProcessReportList(new ArrayList<>(newTypes), businessUnitList);
                exportTracker.getRskProcessReportSet().addAll(newTypes);
                for (RskProcessReport rskProcessReport : rskProcessReportList) {
                    getAndSetAllMemoTexts(rskProcessReport);
                    resultantMigrationDTO.getRskProcessReportList().add(rskProcessReport);
                    newTypes.remove(rskProcessReport.getRskRptType());
                    exportTracker.logExportSuccess(recordType, rskProcessReport.getRskRptType());
                }
                for (String reportType : newTypes) {
                    exportTracker.logNotFound(recordType, reportType);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailureInBatch(recordType, newTypes, ex);
                throw ex;
            }
        }
    }

    private void getAndSetAllMemoTexts(RskProcessReport report) {
        report.setIntroMtsnText(memoService.getMemoTextHtml(report.getIntroMtsn(), "RSK", "A", report.getBusinessUnit()));
        report.setCloseMtsnText(memoService.getMemoTextHtml(report.getCloseMtsn(), "RSK", "A", report.getBusinessUnit()));
        report.setPageFooterMtsnText(memoService.getMemoTextHtml(report.getPageHeaderMtsn(), "RSK", "A", report.getBusinessUnit()));
        report.setPageFooterMtsnText(memoService.getMemoTextHtml(report.getPageFooterMtsn(), "RSK", "A", report.getBusinessUnit()));
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getRskProcessReportList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                Map<String, RskProcessReport> existingReportMap = getExistingRskProcessReportMap(resultantMigrationDTO.getRskProcessReportList(), businessUnitList);

                for (RskProcessReport rskProcessReport : resultantMigrationDTO.getRskProcessReportList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingReportMap.get(rskProcessReport.getRskRptType()) != null, importTracker);
                    RecordAndStatus<RskProcessReport> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getRskProcessReportMap(), rskProcessReport.getRskRptType(), rskProcessReport);
                    if (!isNull(operationType)) {
                        try {
                            importRskProcesReport(rskProcessReport, operationType, existingReportMap);
                            importTracker.logSaveSuccessful(recordType, rskProcessReport.getRskRptType(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, rskProcessReport.getRskRptType(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, rskProcessReport.getRskRptType());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private Map<String, RskProcessReport> getExistingRskProcessReportMap(List<RskProcessReport> rskProcessReportList, List<String> businessUnitList) {
        List<String> reportTypes = rskProcessReportList.stream().map(RskProcessReport::getRskRptType).collect(Collectors.toList());
        List<RskProcessReport> existingReportList = rskProcessReportDAO.getRskProcessReportList(reportTypes, businessUnitList);
        Map<String, RskProcessReport> existingReportMap = new HashMap<>();
        if (!isNull(existingReportList)) {
            existingReportMap = ListUtils.listToMap(existingReportList, RskProcessReport::getRskRptType);
        }
        return existingReportMap;
    }

    private void importRskProcesReport(RskProcessReport rskProcessReport, ImportTracker.OPERATION_TYPE operationType,
                                       Map<String, RskProcessReport> existingReportMap) throws IOException {

        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            RskProcessReport previousRecord = existingReportMap.get(rskProcessReport.getRskRptType());
            rskProcessReport.setRskProcessReportPk(previousRecord.getRskProcessReportPk());
            rskProcessReport.setBusinessUnit(previousRecord.getBusinessUnit());
        } else {
            rskProcessReport.setRskProcessReportPk(0);
            rskProcessReport.setBusinessUnit(userInfo.getBusinessUnit());
        }
        rskProcessReport.setIntroMtsn(memoService.saveMemoHtml(
                "RSK",
                rskProcessReport.getBusinessUnit(),
                rskProcessReport.getIntroMtsnText(),
                rskProcessReport.getIntroMtsn())
        );
        rskProcessReport.setCloseMtsn(memoService.saveMemoHtml(
                "RSK",
                rskProcessReport.getBusinessUnit(),
                rskProcessReport.getCloseMtsnText(),
                rskProcessReport.getCloseMtsn())
        );
        rskProcessReport.setPageHeaderMtsn(memoService.saveMemoHtml(
                "RSK",
                rskProcessReport.getBusinessUnit(),
                rskProcessReport.getPageHeaderMtsnText(),
                rskProcessReport.getPageHeaderMtsn())
        );
        rskProcessReport.setPageFooterMtsn(memoService.saveMemoHtml(
                "RSK",
                rskProcessReport.getBusinessUnit(),
                rskProcessReport.getPageFooterMtsnText(),
                rskProcessReport.getPageFooterMtsn())
        );
        rskProcessReportDAO.saveOrUpdate(rskProcessReport);
    }
}
