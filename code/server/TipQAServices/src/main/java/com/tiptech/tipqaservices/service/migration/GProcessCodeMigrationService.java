// LINT_TAG DF6AAE8D259B815B5FA4F060C1155D40F51465A4B93CDDE4EBE3D9B73BFB91FC
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GProcessCodesDAO;
import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "GProcessCodeMigrationService")
public class GProcessCodeMigrationService extends BaseMigrationService {
    final String recordType = "Process Code";
    final String ImportExportKeyForList = "gProcessCodesList";

    @Autowired
    private GProcessCodesDAO gProcessCodesDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, String moduleType, Set<String> processCodes, List<String> businessUnitList) {
        boolean success = true;
        Set<String> filteredProcessCodes = processCodes.stream().filter(processCode -> !exportTracker.getProcessCodeSet().contains(processCode) && !StringHelper.isNullorEmpty(processCode)).collect(Collectors.toSet());
        if (!filteredProcessCodes.isEmpty()) {
            try {
                exportTracker.getProcessCodeSet().addAll(filteredProcessCodes);
                List<GProcessCodes> gProcessCodesList = gProcessCodesDAO.getGProcessCodesList(new ArrayList<>(filteredProcessCodes), businessUnitList, null);
                for (GProcessCodes gProcessCodes : gProcessCodesList) {
                    resultantMigrationDTO.getgProcessCodesList().add(gProcessCodes);
                    filteredProcessCodes.remove(gProcessCodes.getProcessCode());
                    exportTracker.logExportSuccess(recordType, gProcessCodes.getProcessCode() + ", " + moduleType);
                }
                for (String processCode : filteredProcessCodes) {
                    exportTracker.logNotFound(recordType, processCode + ", " + moduleType);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", filteredProcessCodes), ex);
                throw ex;
            }
        }
        return success;
    }

    private Map<String, GProcessCodes> getExistingProcessCodeMap(List<GProcessCodes> processCodesToExportList, List<String> businessUnitList) {
        List<String> processCodees = processCodesToExportList.stream().map(GProcessCodes::getProcessCode).collect(Collectors.toList());
        List<GProcessCodes> existingProcessCodeList = gProcessCodesDAO.getGProcessCodesList(processCodees, businessUnitList, null);
        Map<String, GProcessCodes> existingProcessCodeMap = new HashMap<>();
        if (!isNull(existingProcessCodeList)) {
            existingProcessCodeMap = ListUtils.listToMap(existingProcessCodeList, GProcessCodes::getProcessCode);
        }
        return existingProcessCodeMap;
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getgProcessCodesList())
                && !resultantMigrationDTO.getgProcessCodesList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                Map<String, GProcessCodes> existingProcessCodeMap = getExistingProcessCodeMap(resultantMigrationDTO.getgProcessCodesList(), businessUnitList);
                for (GProcessCodes gProcessCode : resultantMigrationDTO.getgProcessCodesList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingProcessCodeMap.get(gProcessCode.getProcessCode()) != null, importTracker);
                    RecordAndStatus<GProcessCodes> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getProcessCodesMap(), gProcessCode.getProcessCode(), gProcessCode);
                    if (!isNull(operationType)) {
                        try {
                            gProcessCode.setDateRevised(currentDate);
                            gProcessCode.setRevisedBy(userInfo.getLoginId());
                            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                                GProcessCodes previousRecord = existingProcessCodeMap.get(gProcessCode.getProcessCode());
                                gProcessCode.setGProcessCodesPk(previousRecord.getGProcessCodesPk());
                                gProcessCode.setBusinessUnit(previousRecord.getBusinessUnit());
                            } else {
                                gProcessCode.setGProcessCodesPk(0);
                                gProcessCode.setBusinessUnit(userInfo.getBusinessUnit());
                            }
                            gProcessCodesDAO.saveOrUpdate(gProcessCode);
                            importTracker.logSaveSuccessful(recordType, gProcessCode.getProcessCode(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, gProcessCode.getProcessCode(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, gProcessCode.getProcessCode());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }
}
