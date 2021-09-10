// LINT_TAG 9FCED110910623DEE60C40D14883E0A695B1276974057AF76932DA4CD96F2BE8
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.ComplaintHandlingDAO;
import com.tiptech.tipqadatamodel.domain.ChProcessReport;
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

@Service(value = "ChProcessReportMigrationService")
public class ChProcessReportMigrationService extends BaseMigrationService {
    final String recordType = "CH Process Report";
    final String ImportExportKeyForList = "chProcessReportList";

    @Autowired
    ComplaintHandlingDAO complaintHandlingDAO;

    @Autowired
    MemoService memoService;

    @Autowired
    UserInfo userInfo;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> reportTypes, List<String> businessUnitList) {
        Set<String> newReportTypes = reportTypes.stream().filter(reportType -> !exportTracker.getChProcessReportSet().contains(reportType)  && !StringHelper.isNullorEmpty(reportType)).collect(Collectors.toSet());
        if (!newReportTypes.isEmpty()) {
            try {
                List<ChProcessReport> chProcessReportList = complaintHandlingDAO.getChTypeRelData(
                        new ArrayList<>(newReportTypes),
                        businessUnitList,
                        "chRptType",
                        ChProcessReport.class);
                resultantMigrationDTO.getChProcessReportList().addAll(chProcessReportList);
                exportTracker.getChProcessReportSet().addAll(newReportTypes);
                for (ChProcessReport chProcessReport : chProcessReportList) {
                    getAndSetAllMemoTexts(chProcessReport);
                    newReportTypes.remove(chProcessReport.getChRptType());
                    exportTracker.logExportSuccess(recordType, chProcessReport.getChRptType());
                }
                for (String reportType : newReportTypes) {
                    exportTracker.logNotFound(recordType, reportType);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", newReportTypes), ex);
                throw ex;
            }
        }
    }

    private void getAndSetAllMemoTexts(ChProcessReport chRpt) {
        chRpt.setIntroductionMtsnText(memoService.getMemoTextHtml(chRpt.getIntroductionMtsn(), "CH", "A", chRpt.getBusinessUnit()));
        chRpt.setClosingMtsnText(memoService.getMemoTextHtml(chRpt.getClosingMtsn(), "CH", "A", chRpt.getBusinessUnit()));
        chRpt.setPageHeaderMtsnText(memoService.getMemoTextHtml(chRpt.getPageHeaderMtsn(), "CH", "A", chRpt.getBusinessUnit()));
        chRpt.setPageFooterMtsnText(memoService.getMemoTextHtml(chRpt.getPageFooterMtsn(), "CH", "A", chRpt.getBusinessUnit()));
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getChProcessReportList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                Map<String, ChProcessReport> existingReportMap = getExistingChProcessReportMap(resultantMigrationDTO.getChProcessReportList(), businessUnitList);
                for (ChProcessReport chProcessReport : resultantMigrationDTO.getChProcessReportList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingReportMap.get(chProcessReport.getChRptType()) != null, importTracker);
                    RecordAndStatus<ChProcessReport> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getChProcessReportMap(), chProcessReport.getChRptType(), chProcessReport);
                    if (!isNull(operationType)) {
                        try {
                            importChProcessReport(chProcessReport, operationType, existingReportMap);
                            importTracker.logSaveSuccessful(recordType, chProcessReport.getChRptType(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, chProcessReport.getChRptType(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, chProcessReport.getChRptType());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private Map<String, ChProcessReport> getExistingChProcessReportMap(List<ChProcessReport> chProcessReportToExport, List<String> businessUnitList) {
        List<ChProcessReport> existingReportList = complaintHandlingDAO.getChTypeRelData(
                chProcessReportToExport.stream().map(ChProcessReport::getChRptType).collect(Collectors.toList()),
                businessUnitList,
                "chRptType",
                ChProcessReport.class);
        Map<String, ChProcessReport> existingReportMap = new HashMap<>();
        if (!isNull(existingReportList)) {
            existingReportMap = ListUtils.listToMap(existingReportList, ChProcessReport::getChRptType);
        }
        return existingReportMap;
    }

    private void importChProcessReport(ChProcessReport chProcessReport, ImportTracker.OPERATION_TYPE operationType, Map<String, ChProcessReport> existingReportMap) throws IOException {

        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            ChProcessReport previousRecord = existingReportMap.get(chProcessReport.getChRptType());
            chProcessReport.setChProcessReportPk(previousRecord.getChProcessReportPk());
            chProcessReport.setBusinessUnit(previousRecord.getBusinessUnit());
        } else {
            chProcessReport.setChProcessReportPk(0);
            chProcessReport.setBusinessUnit(userInfo.getBusinessUnit());
        }

        chProcessReport.setIntroductionMtsn(memoService.saveMemoHtml(
                "CH",
                chProcessReport.getBusinessUnit(),
                chProcessReport.getIntroductionMtsnText(),
                chProcessReport.getIntroductionMtsn()));

        chProcessReport.setClosingMtsn(memoService.saveMemoHtml(
                "CH",
                chProcessReport.getBusinessUnit(),
                chProcessReport.getClosingMtsnText(),
                chProcessReport.getClosingMtsn()));

        chProcessReport.setPageHeaderMtsn(memoService.saveMemoHtml(
                "CH",
                chProcessReport.getBusinessUnit(),
                chProcessReport.getPageFooterMtsnText(),
                chProcessReport.getPageHeaderMtsn()));

        chProcessReport.setPageFooterMtsn(memoService.saveMemoHtml(
                "CH",
                chProcessReport.getBusinessUnit(),
                chProcessReport.getPageFooterMtsnText(),
                chProcessReport.getPageFooterMtsn()));

        complaintHandlingDAO.saveOrUpdate(chProcessReport);
    }
}
