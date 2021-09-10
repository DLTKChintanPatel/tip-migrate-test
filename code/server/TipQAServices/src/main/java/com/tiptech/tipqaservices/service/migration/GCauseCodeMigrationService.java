// LINT_TAG 9DFC6FA9CEF46B701E01359BBA6E51F4B942DAA9CFB555E79D05A1F0B554E69E
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GCauseCodesDAO;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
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

@Service(value = "GCauseCodeMigrationService")
public class GCauseCodeMigrationService extends BaseMigrationService {
    final String recordType = "Cause Code";
    final String ImportExportKeyForList = "gCauseCodesList";

    @Autowired
    private GCauseCodesDAO gCauseCodesDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, String moduleType, Set<String> causeCodes, List<String> businessUnitList) {
        Set<String> filteredCauseCodes = causeCodes.stream().filter(causeCode -> !exportTracker.getCauseCodeSet().contains(causeCode) && !StringHelper.isNullorEmpty(causeCode)).collect(Collectors.toSet());
        if (!filteredCauseCodes.isEmpty()) {
            try {
                List<GCauseCodes> gCauseCodesList = gCauseCodesDAO.getGCauseCodesList(new ArrayList<>(filteredCauseCodes), businessUnitList, null);
                exportTracker.getCauseCodeSet().addAll(filteredCauseCodes);
                for (GCauseCodes gCauseCodes : gCauseCodesList) {
                    resultantMigrationDTO.getgCauseCodesList().add(gCauseCodes);
                    filteredCauseCodes.remove(gCauseCodes.getCauseCode());
                    exportTracker.logExportSuccess(recordType, gCauseCodes.getCauseCode() + ", " + moduleType);
                }
                for (String causeCode : filteredCauseCodes) {
                    exportTracker.logNotFound(recordType, causeCode + ", " + moduleType);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", filteredCauseCodes), ex);
                throw ex;
            }
        }
    }

    private Map<String, GCauseCodes> getExistingCauseCodeMap(List<GCauseCodes> causeCodesToExportList, List<String> businessUnitList) {
        List<String> causeCodes = causeCodesToExportList.stream().map(GCauseCodes::getCauseCode).collect(Collectors.toList());
        List<GCauseCodes> existingCauseCodeList = gCauseCodesDAO.getGCauseCodesList(causeCodes, businessUnitList, null);
        Map<String, GCauseCodes> existingCauseCodeMap = new HashMap<>();
        if (!isNull(existingCauseCodeList)) {
            existingCauseCodeMap = ListUtils.listToMap(existingCauseCodeList, GCauseCodes::getCauseCode);
        }
        return existingCauseCodeMap;
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !isNull(resultantMigrationDTO.getgCauseCodesList()) && !resultantMigrationDTO.getgCauseCodesList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                Map<String, GCauseCodes> existingCauseCodeMap = getExistingCauseCodeMap(resultantMigrationDTO.getgCauseCodesList(), businessUnitList);
                for (GCauseCodes gCauseCodes : resultantMigrationDTO.getgCauseCodesList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingCauseCodeMap.get(gCauseCodes.getCauseCode()) != null, importTracker);
                    RecordAndStatus<GCauseCodes> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getCauseCodeMap(), gCauseCodes.getCauseCode(), gCauseCodes);
                    if (!isNull(operationType)) {
                        try {
                            gCauseCodes.setDateRevised(currentDate);
                            gCauseCodes.setRevisedBy(userInfo.getLoginId());
                            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                                GCauseCodes previousRecord = existingCauseCodeMap.get(gCauseCodes.getCauseCode());
                                gCauseCodes.setGCauseCodesPk(previousRecord.getGCauseCodesPk());
                                gCauseCodes.setBusinessUnit(previousRecord.getBusinessUnit());
                            } else {
                                gCauseCodes.setGCauseCodesPk(0);
                                gCauseCodes.setBusinessUnit(userInfo.getBusinessUnit());
                            }
                            gCauseCodesDAO.saveOrUpdate(gCauseCodes);
                            importTracker.logSaveSuccessful(recordType, gCauseCodes.getCauseCode(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, gCauseCodes.getCauseCode(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, gCauseCodes.getCauseCode());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }
}
