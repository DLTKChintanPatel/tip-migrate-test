// LINT_TAG D4067FAF638136CB31336272BB5E3CEB47337B4232CFB07A46E925CAB83DB04B
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GCategoryDAO;
import com.tiptech.tipqadatamodel.domain.GCategory;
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

@Service(value = "GCategoryMigrationService")
public class GCategoryMigrationService extends BaseMigrationService {
    final String recordType = "Category Code";
    final String ImportExportKeyForList = "gCategoryList";

    @Autowired
    private GCategoryDAO gCategoryDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, String moduleType, Set<String> categoryCodes, List<String> businessUnitList) {
        boolean success = true;
        Set<String> filteredCategoryCodes = categoryCodes.stream().filter(categoryCode -> !exportTracker.getCategoryCodeSet().contains(categoryCode) && !StringHelper.isNullorEmpty(categoryCode)).collect(Collectors.toSet());
        if (!filteredCategoryCodes.isEmpty()) {
            try {
                List<GCategory> gCategoryList = gCategoryDAO.getGCategoryList(new ArrayList<>(filteredCategoryCodes), businessUnitList, null);
                exportTracker.getCategoryCodeSet().addAll(filteredCategoryCodes);
                for (GCategory gCategory : gCategoryList) {
                    resultantMigrationDTO.getgCategoryList().add(gCategory);
                    filteredCategoryCodes.remove(gCategory.getCategory());
                    exportTracker.logExportSuccess(recordType, gCategory.getCategory() + ", " + moduleType);
                }
                for (String categoryCode : filteredCategoryCodes) {
                    exportTracker.logNotFound(recordType, categoryCode + ", " + moduleType);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", filteredCategoryCodes), ex);
                success = false;
            }
        }
        return success;
    }

    private Map<String, GCategory> getExistingCategoryCodeMap(List<GCategory> categoryCodeExportList, List<String> businessUnitList) {
        List<String> categoryCodes = categoryCodeExportList.stream().map(GCategory::getCategory).collect(Collectors.toList());
        List<GCategory> existingCategoryCodes = gCategoryDAO.getGCategoryList(categoryCodes, businessUnitList, null);
        Map<String, GCategory> existingCategoryCodeMap = new HashMap<>();
        if (!isNull(existingCategoryCodes)) {
            existingCategoryCodeMap = ListUtils.listToMap(existingCategoryCodes, GCategory::getCategory);
        }
        return existingCategoryCodeMap;
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getgCategoryList())
                && !resultantMigrationDTO.getgCategoryList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                Map<String, GCategory> existingCategoryCodeMap = getExistingCategoryCodeMap(resultantMigrationDTO.getgCategoryList(), businessUnitList);
                for (GCategory gCategory : resultantMigrationDTO.getgCategoryList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingCategoryCodeMap.get(gCategory.getCategory()) != null, importTracker);
                    RecordAndStatus<GCategory> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getCategoryCodeMap(), gCategory.getCategory(), gCategory);
                    if (!isNull(operationType)) {
                        try {
                            gCategory.setDateRevised(currentDate);
                            gCategory.setRevisedBy(userInfo.getLoginId());
                            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                                GCategory previousRecord = existingCategoryCodeMap.get(gCategory.getCategory());
                                gCategory.setGCategoryPk(previousRecord.getGCategoryPk());
                                gCategory.setBusinessUnit(previousRecord.getBusinessUnit());
                            } else {
                                gCategory.setGCategoryPk(0);
                                gCategory.setBusinessUnit(userInfo.getBusinessUnit());
                            }
                            gCategoryDAO.saveOrUpdate(gCategory);
                            importTracker.logSaveSuccessful(recordType, gCategory.getCategory(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, gCategory.getCategory(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, gCategory.getCategory());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }
}
