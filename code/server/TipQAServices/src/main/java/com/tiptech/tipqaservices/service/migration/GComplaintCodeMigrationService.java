// LINT_TAG 5B64E089A92160AE4338D3B9F4D808A50CB840B134A5ACE1DA60F783D0F065CB
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GComplaintCodeDAO;
import com.tiptech.tipqadatamodel.domain.GComplaintCode;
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

@Service(value = "GComplaintCodeMigrationService")
public class GComplaintCodeMigrationService extends BaseMigrationService {
    final String recordType = "Complaint Code";
    final String ImportExportKeyForList = "gComplaintCodeList";

    @Autowired
    GComplaintCodeDAO gComplaintCodeDAO;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, String moduleType, Set<String> complaintCodes, List<String> businessUnitList) {
        Set<String> filteredComplaintCodes = complaintCodes.stream().filter(complaintCode -> !exportTracker.getComplaintCodeSet().contains(complaintCode) && !StringHelper.isNullorEmpty(complaintCode)).collect(Collectors.toSet());
        if (!filteredComplaintCodes.isEmpty()) {
            try {
                List<GComplaintCode> gComplaintCodeList = gComplaintCodeDAO.getGComplaintCodeList(new ArrayList<>(filteredComplaintCodes), businessUnitList, null);
                exportTracker.getComplaintCodeSet().addAll(filteredComplaintCodes);
                for (GComplaintCode gComplaintCode : gComplaintCodeList) {
                    resultantMigrationDTO.getgComplaintCodeList().add(gComplaintCode);
                    filteredComplaintCodes.remove(gComplaintCode.getComplaintCode());
                    exportTracker.logExportSuccess(recordType, gComplaintCode.getComplaintCode() + ", " + moduleType);
                }
                for (String complaintCode : filteredComplaintCodes) {
                    exportTracker.logNotFound(recordType, complaintCode + ", " + moduleType);
                }
            }
            catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", filteredComplaintCodes), ex);
                throw ex;
            }
        }
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getgComplaintCodeList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                Map<String, GComplaintCode> existingComplaintCodeMap = getExistingComplaintCodeMap(resultantMigrationDTO.getgComplaintCodeList(), businessUnitList);

                for (GComplaintCode complaintCode : resultantMigrationDTO.getgComplaintCodeList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingComplaintCodeMap.get(complaintCode.getComplaintCode()) != null, importTracker);
                    RecordAndStatus<GComplaintCode> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getComplaintCodeMap(), complaintCode.getComplaintCode(), complaintCode);
                    if (!isNull(operationType)) {
                        try {
                            complaintCode.setDateRevised(currentDate);
                            complaintCode.setRevisedBy(userInfo.getLoginId());
                            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                                GComplaintCode previousRecord = existingComplaintCodeMap.get(complaintCode.getComplaintCode());
                                complaintCode.setGComplaintCodePk(previousRecord.getGComplaintCodePk());
                                complaintCode.setBusinessUnit(previousRecord.getBusinessUnit());
                            } else {
                                complaintCode.setGComplaintCodePk(0);
                                complaintCode.setBusinessUnit(userInfo.getBusinessUnit());
                            }
                            gComplaintCodeDAO.saveOrUpdate(complaintCode);
                            importTracker.logSaveSuccessful(recordType, complaintCode.getComplaintCode(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, complaintCode.getComplaintCode(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, complaintCode.getComplaintCode());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private Map<String, GComplaintCode> getExistingComplaintCodeMap(List<GComplaintCode> complaintCodeToExportList, List<String> businessUnitList) {
        List<String> complaintCodes = complaintCodeToExportList.stream().map(GComplaintCode::getComplaintCode).collect(Collectors.toList());
        List<GComplaintCode> existingComplaintCodes = gComplaintCodeDAO.getGComplaintCodeList(complaintCodes, businessUnitList, null);
        Map<String, GComplaintCode> existingComplaintCodeMap = new HashMap<>();
        if (!isNull(existingComplaintCodes)) {
            existingComplaintCodeMap = ListUtils.listToMap(existingComplaintCodes, GComplaintCode::getComplaintCode);
        }
        return existingComplaintCodeMap;
    }
}
