// LINT_TAG 1E8253A80DECBF9742BF15EE639E600702DD2C8A1080A6365C736BFE5BD37DA
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.ComplaintHandlingDAO;
import com.tiptech.tipqadatamodel.domain.ChProductGroup;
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

@Service(value = "ChProductGroupMigrationService")
public class ChProductGroupMigrationService extends BaseMigrationService {
    final String recordType = "CH Product Group";
    final String ImportExportKeyForList = "chProductGroupList";

    @Autowired
    ComplaintHandlingDAO complaintHandlingDAO;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> productGroups, List<String> businessUnitList) {
        Set<String> newProductGroups = productGroups.stream().filter(group -> !exportTracker.getChProductGroupSet().contains(group) && !StringHelper.isNullorEmpty(group)).collect(Collectors.toSet());
        if (!newProductGroups.isEmpty()) {
            try {
                List<ChProductGroup> productGroupList = complaintHandlingDAO.getChTypeRelData(
                        new ArrayList<>(newProductGroups),
                        businessUnitList,
                        "productGroup",
                        ChProductGroup.class);
                exportTracker.getChProductGroupSet().addAll(newProductGroups);
                for (ChProductGroup productGroup : productGroupList) {
                    resultantMigrationDTO.getChProductGroupList().add(productGroup);
                    exportTracker.logExportSuccess(recordType, productGroup.getProductGroup());
                    newProductGroups.remove(productGroup.getProductGroup());
                }
                for (String productGroup : newProductGroups) {
                    exportTracker.logNotFound(recordType, productGroup);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", newProductGroups), ex);
                throw ex;
            }
        }
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getChProductGroupList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                Map<String, ChProductGroup> existingChProductGroup = getExistingProductGroupMap(resultantMigrationDTO.getChProductGroupList(), businessUnitList);
                for (ChProductGroup productGroup : resultantMigrationDTO.getChProductGroupList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingChProductGroup.get(productGroup.getProductGroup()) != null, importTracker);
                    RecordAndStatus<ChProductGroup> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getChProductGroupMap(), productGroup.getProductGroup(), productGroup);
                    if (!isNull(operationType)) {
                        try {
                            productGroup.setDateRevised(currentDate);
                            productGroup.setRevisedBy(userInfo.getLoginId());
                            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                                ChProductGroup previousRecord = existingChProductGroup.get(productGroup.getProductGroup());
                                productGroup.setChProductGroupPk(previousRecord.getChProductGroupPk());
                                productGroup.setBusinessUnit(previousRecord.getBusinessUnit());
                            } else {
                                productGroup.setChProductGroupPk(0);
                                productGroup.setBusinessUnit(userInfo.getBusinessUnit());
                            }
                            complaintHandlingDAO.saveOrUpdate(productGroup);
                            importTracker.logSaveSuccessful(recordType, productGroup.getProductGroup(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, productGroup.getProductGroup(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, productGroup.getProductGroup());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private Map<String, ChProductGroup> getExistingProductGroupMap(List<ChProductGroup> productGroupList, List<String> businessUnitList) {
        List<ChProductGroup> existingProductGroupList = complaintHandlingDAO.getChTypeRelData(
                productGroupList.stream().map(ChProductGroup::getProductGroup).collect(Collectors.toList()),
                businessUnitList,
                "productGroup",
                ChProductGroup.class);
        Map<String, ChProductGroup> existingProductGroup = new HashMap<>();
        if (!isNull(existingProductGroupList)) {
            existingProductGroup = ListUtils.listToMap(existingProductGroupList, ChProductGroup::getProductGroup);
        }
        return existingProductGroup;
    }
}
