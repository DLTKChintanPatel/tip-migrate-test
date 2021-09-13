// LINT_TAG 537804E9092B8F3B1D75A49BD1EE105A99EE600714089DDAFBE81FC4C9C9497F
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.NcProcessReportDAO;
import com.tiptech.tipqadatamodel.domain.NcProcessReport;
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

@Service(value = "NcProcessReportMigrationService")
public class NcProcessReportMigrationService extends BaseMigrationService {
    final String recordType = "NC Process Report";
    final String ImportExportKeyForList = "ncProcessReportList";

    @Autowired
    NcProcessReportDAO ncProcessReportDAO;

    @Autowired
    MemoService memoService;

    @Autowired
    UserInfo userInfo;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> types, List<String> businessUnitList) {
        Set<String> newTypes = types.stream().filter(x -> !exportTracker.getNcProcessReportSet().contains(x) && !StringHelper.isNullorEmpty(x)).collect(Collectors.toSet());
        if (!newTypes.isEmpty()) {
            try {
                List<NcProcessReport> ncProcessReportList = ncProcessReportDAO.getNcProcessReportList(new ArrayList<>(newTypes), businessUnitList);
                exportTracker.getNcProcessReportSet().addAll(newTypes);
                for (NcProcessReport ncProcessReport : ncProcessReportList) {
                    getAndSetAllMemoTexts(ncProcessReport);
                    resultantMigrationDTO.getNcProcessReportList().add(ncProcessReport);
                    newTypes.remove(ncProcessReport.getNcRptType());
                    exportTracker.logExportSuccess(recordType, ncProcessReport.getNcRptType());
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

    private void getAndSetAllMemoTexts(NcProcessReport ncProcessReport) {
        ncProcessReport.setIntroMtsnText(memoService.getMemoTextHtml(ncProcessReport.getIntroMtsn(), "NC", "A", ncProcessReport.getBusinessUnit()));
        ncProcessReport.setCloseMtsnText(memoService.getMemoTextHtml(ncProcessReport.getCloseMtsn(), "NC", "A", ncProcessReport.getBusinessUnit()));
        ncProcessReport.setPageFooterMtsnText(memoService.getMemoTextHtml(ncProcessReport.getPageHeaderMtsn(), "NC", "A", ncProcessReport.getBusinessUnit()));
        ncProcessReport.setPageFooterMtsnText(memoService.getMemoTextHtml(ncProcessReport.getPageFooterMtsn(), "NC", "A", ncProcessReport.getBusinessUnit()));
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getNcProcessReportList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                Map<String, NcProcessReport> existingReportMap = getExistingNCProcessReportMap(resultantMigrationDTO.getNcProcessReportList(), businessUnitList);

                for (NcProcessReport ncProcessReport : resultantMigrationDTO.getNcProcessReportList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingReportMap.get(ncProcessReport.getNcRptType()) != null, importTracker);
                    RecordAndStatus<NcProcessReport> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getNcProcessReportMap(), ncProcessReport.getNcRptType(), ncProcessReport);
                    if (!isNull(operationType)) {
                        try {
                            importNcProcesReport(ncProcessReport, operationType, existingReportMap);
                            importTracker.logSaveSuccessful(recordType, ncProcessReport.getNcRptType(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, ncProcessReport.getNcRptType(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, ncProcessReport.getNcRptType());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private Map<String, NcProcessReport> getExistingNCProcessReportMap(List<NcProcessReport> ncProcessReportList, List<String> businessUnitList) {
        List<String> reportTypes = ncProcessReportList.stream().map(NcProcessReport::getNcRptType).collect(Collectors.toList());
        List<NcProcessReport> existingReportList = ncProcessReportDAO.getNcProcessReportList(reportTypes, businessUnitList);
        Map<String, NcProcessReport> existingReportMap = new HashMap<>();
        if (!isNull(existingReportList)) {
            existingReportMap = ListUtils.listToMap(existingReportList, NcProcessReport::getNcRptType);
        }
        return existingReportMap;
    }

    private void importNcProcesReport(NcProcessReport ncProcessReport, ImportTracker.OPERATION_TYPE operationType,
                                      Map<String, NcProcessReport> existingReportMap) throws IOException {

        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            NcProcessReport previousRecord = existingReportMap.get(ncProcessReport.getNcRptType());
            ncProcessReport.setNcProcessReportPk(previousRecord.getNcProcessReportPk());
            ncProcessReport.setBusinessUnit(previousRecord.getBusinessUnit());
        } else {
            ncProcessReport.setNcProcessReportPk(0);
            ncProcessReport.setBusinessUnit(userInfo.getBusinessUnit());
        }
        ncProcessReport.setIntroMtsn(memoService.saveMemoHtml(
                "NC",
                ncProcessReport.getBusinessUnit(),
                ncProcessReport.getIntroMtsnText(),
                ncProcessReport.getIntroMtsn())
        );
        ncProcessReport.setCloseMtsn(memoService.saveMemoHtml(
                "NC",
                ncProcessReport.getBusinessUnit(),
                ncProcessReport.getCloseMtsnText(),
                ncProcessReport.getCloseMtsn())
        );
        ncProcessReport.setPageHeaderMtsn(memoService.saveMemoHtml(
                "NC",
                ncProcessReport.getBusinessUnit(),
                ncProcessReport.getPageHeaderMtsnText(),
                ncProcessReport.getPageHeaderMtsn())
        );
        ncProcessReport.setPageFooterMtsn(memoService.saveMemoHtml(
                "NC",
                ncProcessReport.getBusinessUnit(),
                ncProcessReport.getPageFooterMtsnText(),
                ncProcessReport.getPageFooterMtsn())
        );
        ncProcessReportDAO.saveOrUpdate(ncProcessReport);
    }
}
