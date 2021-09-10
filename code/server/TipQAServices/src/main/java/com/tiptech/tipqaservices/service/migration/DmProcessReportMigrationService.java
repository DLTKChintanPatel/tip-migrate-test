// LINT_TAG EEC138BAFAC6BB3C0355ED7D80DFB54A86AA5A82FEFEECEE386A1B4D62CBD5A
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.DmProcessReportDAO;
import com.tiptech.tipqadatamodel.domain.DmProcessReport;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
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
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "DmProcessReportMigrationService")
public class DmProcessReportMigrationService extends BaseMigrationService {
    final String recordType = "DM Process Report";
    final String ImportExportKeyForList = "dmProcessReportList";

    @Autowired
    private DmProcessReportDAO dmProcessReportDAO;

    @Autowired
    private MemoService memoService;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private DateUtils dateUtils;

    public static String getKey(DmProcessReport report) {
        return getKey(report.getRptHeader());
    }

    public static String getKey(String reportHeader) {
        return reportHeader;
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                 List<String> dmProcessReportHeaderSet, List<String> businessUnitList) {
        Set<String> newDmProcessReportHeaderSet = dmProcessReportHeaderSet.stream()
                .filter(item -> !exportTracker.getDmProcessReportHeaderSet().contains(item)  && !StringHelper.isNullorEmpty(item))
                .collect(Collectors.toSet());

        if (!newDmProcessReportHeaderSet.isEmpty()) {
            try {
                List<DmProcessReport> dmProcessReports = dmProcessReportDAO.getDmProcessReportList(new ArrayList<>(newDmProcessReportHeaderSet), businessUnitList);
                exportTracker.getDmProcessReportHeaderSet().addAll(newDmProcessReportHeaderSet);

                for (DmProcessReport dmProcessReport : dmProcessReports) {
                    getAndSetAllMemoTexts(dmProcessReport);
                    resultantMigrationDTO.getDmProcessReportList().add(dmProcessReport);
                    newDmProcessReportHeaderSet.remove(dmProcessReport.getRptHeader());
                    exportTracker.logExportSuccess(recordType, dmProcessReport.getRptHeader());
                }
                for (String reportHeader : newDmProcessReportHeaderSet) {
                    exportTracker.logNotFound(recordType, reportHeader);
                }

            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", newDmProcessReportHeaderSet), ex);
                throw ex;
            }
        }
    }

    private void getAndSetAllMemoTexts(DmProcessReport dmProcessReport) {
        if (dmProcessReport.getPageHeaderMtsn() != null && dmProcessReport.getPageHeaderMtsn() > 0) {
            MemoResponseDTO resp = memoService.getMemoText(new MemoRequestDTO("DM", "A", dmProcessReport.getPageHeaderMtsn()), dmProcessReport.getBusinessUnit());
            dmProcessReport.setPageHeaderText(resp.getMemoHtml());
        }
        if (dmProcessReport.getPageFooterMtsn() != null && dmProcessReport.getPageFooterMtsn() > 0) {
            MemoResponseDTO resp = memoService.getMemoText(new MemoRequestDTO("DM", "A", dmProcessReport.getPageFooterMtsn()), dmProcessReport.getBusinessUnit());
            dmProcessReport.setPageFooterText(resp.getMemoHtml());
        }
    }

    private Map<String, DmProcessReport> getExistingDmProcessReportMap(List<DmProcessReport> dmProcessReportToExport, List<String> businessUnitList) {
        List<String> reportHeaders = dmProcessReportToExport.stream().map(DmProcessReport::getRptHeader).collect(Collectors.toList());
        List<DmProcessReport> existingReportList = dmProcessReportDAO.getDmProcessReportList(reportHeaders, businessUnitList);
        Map<String, DmProcessReport> existingReportMap = new HashMap<>();
        if (!isNull(existingReportList)) {
            existingReportMap = ListUtils.listToMap(existingReportList, DmProcessReport::getRptHeader);
        }
        return existingReportMap;
    }

    private void saveOrUpdateDmProcessReport(DmProcessReport dmProcessReport,
                                             Date currentDate,
                                             ImportTracker.OPERATION_TYPE operationType,
                                             Map<String, DmProcessReport> existingReportMap) throws IOException {

        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            DmProcessReport previousRecord = existingReportMap.get(dmProcessReport.getRptHeader());
            dmProcessReport.setDmProcessReportPk(previousRecord.getDmProcessReportPk());
            dmProcessReport.setBusinessUnit(previousRecord.getBusinessUnit());
        } else {
            dmProcessReport.setDmProcessReportPk(0);
            dmProcessReport.setBusinessUnit(userInfo.getBusinessUnit());
        }
        dmProcessReport.setDateRevised(currentDate);
        dmProcessReport.setRevisedBy(userInfo.getLoginId());
        dmProcessReport.setPageHeaderMtsn(memoService.saveMemoHtml(
                "DM",
                dmProcessReport.getBusinessUnit(),
                dmProcessReport.getPageHeaderText(),
                dmProcessReport.getPageHeaderMtsn()));
        dmProcessReport.setPageFooterMtsn(memoService.saveMemoHtml(
                "DM",
                dmProcessReport.getBusinessUnit(),
                dmProcessReport.getPageFooterText(),
                dmProcessReport.getPageFooterMtsn()));

        dmProcessReportDAO.saveOrUpdate(dmProcessReport);
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getDmProcessReportList())
                && !resultantMigrationDTO.getDmProcessReportList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                Map<String, DmProcessReport> existingReportMap = getExistingDmProcessReportMap(resultantMigrationDTO.getDmProcessReportList(), businessUnitList);
                for (DmProcessReport dmProcessReport : resultantMigrationDTO.getDmProcessReportList()) {
                    RecordAndStatus recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getDmProcessReportMap(), getKey(dmProcessReport), dmProcessReport);
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingReportMap.get(dmProcessReport.getRptHeader()) != null, importTracker);
                    if (!isNull(operationType)) {
                        try {
                            saveOrUpdateDmProcessReport(dmProcessReport, currentDate, operationType, existingReportMap);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                            importTracker.logSaveSuccessful(recordType, dmProcessReport.getRptHeader(), operationType);
                        } catch (Exception ex) {
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                            importTracker.logException(recordType, dmProcessReport.getRptHeader(), operationType, ex);
                        }
                    } else {
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        importTracker.logDuplicate(recordType, dmProcessReport.getRptHeader());
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }
}
