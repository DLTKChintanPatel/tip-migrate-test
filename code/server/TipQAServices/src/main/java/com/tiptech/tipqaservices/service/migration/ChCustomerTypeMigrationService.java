// LINT_TAG 659AB86D33FE7F397BACD070A8A60010B3F3F26623B3D87D1B95337FDF5FDACC
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.ComplaintHandlingDAO;
import com.tiptech.tipqadatamodel.domain.ChCustomerType;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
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

@Service(value = "ChCustomerTypeMigrationService")
public class ChCustomerTypeMigrationService extends BaseMigrationService {
    final String recordType = "CH Customer Type";
    final String ImportExportKeyForList = "chCustomerTypeList";

    @Autowired
    ComplaintHandlingDAO complaintHandlingDAO;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> customerTypes, List<String> businessUnitList) {
        Set<String> newCustomerTypes = customerTypes.stream().filter(type -> !exportTracker.getChCustomerTypeSet().contains(type) ).collect(Collectors.toSet());
        if (!newCustomerTypes.isEmpty()) {
            try {
                List<ChCustomerType> customerTypeList = complaintHandlingDAO.getChTypeRelData(
                        new ArrayList<>(newCustomerTypes),
                        businessUnitList,
                        "customerType",
                        ChCustomerType.class);
                exportTracker.getChCustomerTypeSet().addAll(newCustomerTypes);
                for (ChCustomerType customerType : customerTypeList) {
                    resultantMigrationDTO.getChCustomerTypeList().add(customerType);
                    exportTracker.logExportSuccess(recordType, customerType.getCustomerType());
                    newCustomerTypes.remove(customerType.getCustomerType());
                }
                for (String type : newCustomerTypes) {
                    exportTracker.logNotFound(recordType, type);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", newCustomerTypes), ex);
                throw ex;
            }
        }
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getChCustomerTypeList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                Map<String, ChCustomerType> existingChCustomerType = getExistingCustomerTypeMap(resultantMigrationDTO.getChCustomerTypeList(), businessUnitList);

                for (ChCustomerType customerType : resultantMigrationDTO.getChCustomerTypeList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingChCustomerType.get(customerType.getCustomerType()) != null, importTracker);
                    RecordAndStatus<ChCustomerType> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getChCustomerTypeMap(), customerType.getCustomerType(), customerType);
                    if (!isNull(operationType)) {
                        try {
                            customerType.setDateRevised(currentDate);
                            customerType.setRevisedBy(userInfo.getLoginId());
                            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                                ChCustomerType previousRecord = existingChCustomerType.get(customerType.getCustomerType());
                                customerType.setChCustomerTypePk(previousRecord.getChCustomerTypePk());
                                customerType.setBusinessUnit(previousRecord.getBusinessUnit());
                            } else {
                                customerType.setChCustomerTypePk(0);
                                customerType.setBusinessUnit(userInfo.getBusinessUnit());
                            }
                            complaintHandlingDAO.saveOrUpdate(customerType);
                            importTracker.logSaveSuccessful(recordType, customerType.getCustomerType(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, customerType.getCustomerType(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, customerType.getCustomerType());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private Map<String, ChCustomerType> getExistingCustomerTypeMap(List<ChCustomerType> customerTypeList, List<String> businessUnitList) {
        List<ChCustomerType> existingTypesList = complaintHandlingDAO.getChTypeRelData(
                customerTypeList.stream().map(ChCustomerType::getCustomerType).collect(Collectors.toList()),
                businessUnitList,
                "customerType",
                ChCustomerType.class);
        Map<String, ChCustomerType> existingCustomerType = new HashMap<>();
        if (!isNull(existingTypesList)) {
            existingCustomerType = ListUtils.listToMap(existingTypesList, ChCustomerType::getCustomerType);
        }
        return existingCustomerType;
    }
}
