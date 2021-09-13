// LINT_TAG 526DDD421F075E43FF9C0ADB6919DBC0F9E069382B38B5B616CE211E2B5FDBEF
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.SupplierStatusCodesDAO;
import com.tiptech.tipqadatamodel.domain.SrValidStatus;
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

@Service(value = "SupplierStatusMigrationService")
public class SupplierStatusMigrationService extends BaseMigrationService {
    final String recordType = "Supplier Status";
    final String ImportExportKeyForList = "supplierStatusList";

    @Autowired
    SupplierStatusCodesDAO supplierStatusCodesDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> statuses, List<String> businessUnitList) {
        Set<String> newStatuses = statuses.stream().filter(code -> !exportTracker.getSupplierStatusSet().contains(code) && !StringHelper.isNullorEmpty(code)).collect(Collectors.toSet());
        if (!newStatuses.isEmpty()) {
            try {
                List<SrValidStatus> supplierStatusList = supplierStatusCodesDAO.getSupplierStatusList(new ArrayList<>(newStatuses), businessUnitList);
                exportTracker.getSupplierStatusSet().addAll(newStatuses);
                for (SrValidStatus supplierStatus : supplierStatusList) {
                    resultantMigrationDTO.getSupplierStatusList().add(supplierStatus);
                    newStatuses.remove(supplierStatus.getSupplierStatus());
                    exportTracker.logExportSuccess(recordType, supplierStatus.getSupplierStatus() + ", AM");
                }
                for (String supplierStatus : newStatuses) {
                    exportTracker.logNotFound(recordType, supplierStatus + ", AM");
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(AM)", String.join(", ", newStatuses), ex);
                throw ex;
            }
        }
    }

    private Map<String, SrValidStatus> getExistingSupplierStatusMap(List<SrValidStatus> supplierStatusList, List<String> businessUnitList) {
        List<String> supplierStatuses = supplierStatusList.stream().map(SrValidStatus::getSupplierStatus).collect(Collectors.toList());
        List<SrValidStatus> srValidStatusList = supplierStatusCodesDAO.getSupplierStatusList(supplierStatuses, businessUnitList);
        Map<String, SrValidStatus> existingSupplierStatus = new HashMap<>();
        if (!isNull(srValidStatusList)) {
            existingSupplierStatus = ListUtils.listToMap(srValidStatusList, SrValidStatus::getSupplierStatus);
        }
        return existingSupplierStatus;
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getSupplierStatusList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                Map<String, SrValidStatus> existingSupplierStatus = getExistingSupplierStatusMap(resultantMigrationDTO.getSupplierStatusList(), businessUnitList);
                for (SrValidStatus supplierStatus : resultantMigrationDTO.getSupplierStatusList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingSupplierStatus.get(supplierStatus.getSupplierStatus()) != null, importTracker);
                    RecordAndStatus<SrValidStatus> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getSupplierStatusMap(), supplierStatus.getSupplierStatus(), supplierStatus);
                    if (!isNull(operationType)) {
                        try {
                            supplierStatus.setDateRevised(currentDate);
                            supplierStatus.setRevisedBy(userInfo.getLoginId());
                            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                                SrValidStatus previousRecord = existingSupplierStatus.get(supplierStatus.getSupplierStatus());
                                supplierStatus.setSrValidStatusPk(previousRecord.getSrValidStatusPk());
                                supplierStatus.setBusinessUnit(previousRecord.getBusinessUnit());
                            } else {
                                supplierStatus.setSrValidStatusPk(0);
                                supplierStatus.setBusinessUnit(userInfo.getBusinessUnit());
                            }
                            supplierStatusCodesDAO.saveOrUpdate(supplierStatus);
                            importTracker.logSaveSuccessful(recordType, supplierStatus.getSupplierStatus(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, supplierStatus.getSupplierStatus(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, supplierStatus.getSupplierStatus());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }
}
