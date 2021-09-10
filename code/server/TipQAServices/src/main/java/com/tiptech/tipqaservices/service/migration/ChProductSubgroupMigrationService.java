// LINT_TAG 97607E4A9884E222192D0E0304E72599D7147B85DBCEA552B9A4D7B3F982E616
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.ComplaintHandlingDAO;
import com.tiptech.tipqadatamodel.domain.ChProductSubgroup;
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

@Service(value = "ChProductSubgroupMigrationService")
public class ChProductSubgroupMigrationService extends BaseMigrationService {
    final String recordType = "CH Product Subgroup";
    final String ImportExportKeyForList = "chProductSubgroupList";

    @Autowired
    ComplaintHandlingDAO complaintHandlingDAO;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> productSubgroups, List<String> businessUnitList) {
        Set<String> newProductSubgroups = productSubgroups.stream().filter(group -> !exportTracker.getChProductSubgroupSet().contains(group) && !StringHelper.isNullorEmpty(group)).collect(Collectors.toSet());
        if (!newProductSubgroups.isEmpty()) {
            try {
                List<ChProductSubgroup> productSubgroupList = complaintHandlingDAO.getChTypeRelData(
                        new ArrayList<>(newProductSubgroups),
                        businessUnitList,
                        "productSubgroup",
                        ChProductSubgroup.class);
                exportTracker.getChProductSubgroupSet().addAll(newProductSubgroups);
                for (ChProductSubgroup productSubgroup : productSubgroupList) {
                    resultantMigrationDTO.getChProductSubgroupList().add(productSubgroup);
                    exportTracker.logExportSuccess(recordType, productSubgroup.getProductSubgroup());
                    newProductSubgroups.remove(productSubgroup.getProductSubgroup());
                }
                for (String productSubgroup : newProductSubgroups) {
                    exportTracker.logNotFound(recordType, productSubgroup);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", newProductSubgroups), ex);
                throw ex;
            }
        }
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getChProductSubgroupList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                Map<String, ChProductSubgroup> existingChProductSubgroup = getExistingProductSubgroupMap(resultantMigrationDTO.getChProductSubgroupList(), businessUnitList);
                for (ChProductSubgroup productSubgroup : resultantMigrationDTO.getChProductSubgroupList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingChProductSubgroup.get(productSubgroup.getProductSubgroup()) != null, importTracker);
                    RecordAndStatus<ChProductSubgroup> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getChProductSubgroupMap(), productSubgroup.getProductSubgroup(), productSubgroup);
                    if (!isNull(operationType)) {
                        try {
                            productSubgroup.setDateRevised(currentDate);
                            productSubgroup.setRevisedBy(userInfo.getLoginId());
                            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                                ChProductSubgroup previousRecord = existingChProductSubgroup.get(productSubgroup.getProductSubgroup());
                                productSubgroup.setChProductSubgroupPk(previousRecord.getChProductSubgroupPk());
                                productSubgroup.setBusinessUnit(previousRecord.getBusinessUnit());
                            } else {
                                productSubgroup.setChProductSubgroupPk(0);
                                productSubgroup.setBusinessUnit(userInfo.getBusinessUnit());
                            }
                            complaintHandlingDAO.saveOrUpdate(productSubgroup);
                            importTracker.logSaveSuccessful(recordType, productSubgroup.getProductSubgroup(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, productSubgroup.getProductSubgroup(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, productSubgroup.getProductSubgroup());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private Map<String, ChProductSubgroup> getExistingProductSubgroupMap(List<ChProductSubgroup> productSubgroupList, List<String> businessUnitList) {
        List<ChProductSubgroup> existingProductSubgroupList = complaintHandlingDAO.getChTypeRelData(
                productSubgroupList.stream().map(ChProductSubgroup::getProductSubgroup).collect(Collectors.toList()),
                businessUnitList,
                "productSubgroup",
                ChProductSubgroup.class);
        Map<String, ChProductSubgroup> existingProductSubgroup = new HashMap<>();
        if (!isNull(existingProductSubgroupList)) {
            existingProductSubgroup = ListUtils.listToMap(existingProductSubgroupList, ChProductSubgroup::getProductSubgroup);
        }
        return existingProductSubgroup;
    }
}
