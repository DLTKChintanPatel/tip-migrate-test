// LINT_TAG 54C81DB4F80135FFE990210E4D8542D73BA2BDB857ADF13B4DB231440ECA5D8B
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.DMCategoryDAO;
import com.tiptech.tipqadatamodel.domain.DmCatToAprovals;
import com.tiptech.tipqadatamodel.domain.DmCategory;
import com.tiptech.tipqadatamodel.domain.DmCategoryExt;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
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

@Service(value = "DmCategoryCodeMigrationService")
public class DmCategoryCodeMigrationService extends BaseMigrationService {
    final String recordType = "DM Category Code";
    final String ImportExportKeyForList = "dmCategoryList";

    @Autowired
    private DMCategoryDAO dmCategoryDAO;

    @Autowired
    private ApprovalGroupMigrationService approvalGroupMigrationService;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    public static String getKey(DmCategory category) {
        return category.getDmCategory();
    }

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                               List<String> dmCategoryCodes, List<String> businessUnitList) {
        boolean isSuccess = true;
        if (dmCategoryCodes.isEmpty()) {
            return isSuccess;
        }

        Set<String> newDmCategoryCodes = dmCategoryCodes.stream()
                .filter(item -> !exportTracker.getDmCategoryCodeSet().contains(item)  && !StringHelper.isNullorEmpty(item))
                .collect(Collectors.toSet());

        try {
            exportTracker.getCategoryCodeSet().addAll(newDmCategoryCodes);
            List<DmCategory> dmCategoryList = dmCategoryDAO.getDMCategoryList(new ArrayList<>(newDmCategoryCodes), businessUnitList);
            List<DmCatToAprovals> dmCatToApprovalsList = dmCategoryDAO.getDmCatToApprovals(new ArrayList<>(newDmCategoryCodes), businessUnitList);
            for (DmCategory dmCategory : dmCategoryList) {
                List<DmCatToAprovals> catToAprovals = dmCatToApprovalsList.stream().
                        filter(catToAppr -> catToAppr.getDmCategory().equals(dmCategory.getDmCategory())).
                        collect(Collectors.toList());

                addApprovalFromDmCatToApprovals(resultantMigrationDTO, catToAprovals, exportTracker, businessUnitList);
                dmCategory.setDmCatToApprovalsList(catToAprovals);

                resultantMigrationDTO.getDmCategoryList().add(dmCategory);
                newDmCategoryCodes.remove(dmCategory.getDmCategory());
                exportTracker.logExportSuccess(recordType, dmCategory.getDmCategory() + ", DM");
            }
            for (String dmCategory : newDmCategoryCodes) {
                exportTracker.logNotFound(recordType, dmCategory + ", DM");
            }
        } catch (Exception ex) {
            exportTracker.logExportFailure(recordType, String.join(", ", newDmCategoryCodes), ex);
            throw ex;
        }
        return  isSuccess;
    }

    private void addApprovalFromDmCatToApprovals(ResultantMigrationDTO resultantMigrationDTO,
                                                 List<DmCatToAprovals> dmCatToApprovalsList,
                                                 ExportTracker tracker,
                                                 List<String> businessUnitList) {
        if(dmCatToApprovalsList.isEmpty())
        {
            return;
        }
        List<String> approvalKeys = dmCatToApprovalsList.stream()
                .map(DmCatToAprovals::getApprovalGroup)
                .collect(Collectors.toList());
        if(!approvalKeys.isEmpty()) {
            approvalGroupMigrationService.exportBatch(resultantMigrationDTO, tracker, approvalKeys, businessUnitList);
        }
    }

    private Map<String, DmCategory> getExistingDmCategoryCodeMap(List<DmCategory> categoryCodesToExportList, List<String> businessUnitList) {
        List<String> categoryCodes = categoryCodesToExportList.stream().map(DmCategory::getDmCategory).collect(Collectors.toList());
        List<DmCategory> categoryList = dmCategoryDAO.getDMCategoryList(categoryCodes, businessUnitList);
        Map<String, DmCategory> existingCategoryCodeMap = new HashMap<>();
        if (!isNull(categoryList)) {
            existingCategoryCodeMap = ListUtils.listToMap(categoryList, DmCategory::getDmCategory);
        }
        return existingCategoryCodeMap;
    }

    private void saveOrUpdateDmCategory(DmCategory dmCategory,
                                        Date currentDate,
                                        ImportTracker.OPERATION_TYPE operationType,
                                        Map<String, DmCategory> existingCategoryCodeMap,
                                        List<String> businessUnitList,
                                        ImportTracker importTracker) {
        String relationLabel = "DM category to Approval Relation";
        importTracker.logProcessing(recordType, dmCategory.getDmCategory());
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            DmCategory previousRecord = existingCategoryCodeMap.get(dmCategory.getDmCategory());
            dmCategory.setDmCategoryPk(previousRecord.getDmCategoryPk());
            dmCategory.setBusinessUnit(previousRecord.getBusinessUnit());
            // Delete Existing Category to Approval relations when overwriting
            try {
                dmCategoryDAO.deleteDmCatToApprovals(previousRecord.getDmCategory(), businessUnitList);
                importTracker.logSaveSuccessful(makeExistingRelationLabel(relationLabel), null, ImportTracker.OPERATION_TYPE.DELETE, true);
            } catch (Exception ex) {
                importTracker.logException(makeExistingRelationLabel(relationLabel), null, ImportTracker.OPERATION_TYPE.DELETE, ex);
            }
        } else {
            dmCategory.setDmCategoryPk(0);
            dmCategory.setBusinessUnit(userInfo.getBusinessUnit());
        }
        // Save DM Category
        dmCategoryDAO.saveOrUpdate(dmCategory);
        if (dmCategory.getDmCategoryPk() == 0) {
            DmCategory updatedDmCategory = dmCategoryDAO.getDMCategory(businessUnitList, dmCategory.getDmCategory());
            dmCategory.setDmCategoryPk(updatedDmCategory.getDmCategoryPk());
        }
        // Save DM Category Ext
        DmCategoryExt dmCategoryExt = new DmCategoryExt(dmCategory.getDmCategoryPk(), userInfo.getLoginId(), currentDate, dmCategory.getBusinessUnit());
        dmCategoryDAO.saveOrUpdate(dmCategoryExt);
        // Save DM Category To Approval Relations
        for (DmCatToAprovals dmCatToAprovals : dmCategory.getDmCatToApprovalsList()) {
            try {
                RecordAndStatus<GApprGroups> recordAndStatus = importTracker.getRecordMapForImport().getApprovalGroupsMap().get(dmCatToAprovals.getApprovalGroup());
                if (isRecordStatusPassed(recordAndStatus)) {
                    dmCatToAprovals.setDmCatToAprovalsPk(0);
                    dmCatToAprovals.setBusinessUnit(dmCategory.getBusinessUnit());
                    dmCategoryDAO.saveOrUpdate(dmCatToAprovals);
                    importTracker.logSaveSuccessful(relationLabel, dmCatToAprovals.getApprovalGroup(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(relationLabel, dmCatToAprovals.getApprovalGroup(), "Approval Group");
                }
            } catch (Exception ex) {
                importTracker.logException(relationLabel, dmCatToAprovals.getApprovalGroup(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getDmCategoryList())
                && !resultantMigrationDTO.getDmCategoryList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                Map<String, DmCategory> existingCategoryCodeMap = getExistingDmCategoryCodeMap(resultantMigrationDTO.getDmCategoryList(), businessUnitList);
                approvalGroupMigrationService.importBatch(importTracker, resultantMigrationDTO, businessUnitList);
                for (DmCategory dmCategory : resultantMigrationDTO.getDmCategoryList()) {
                    RecordAndStatus recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getDmCategoryMap(), getKey(dmCategory), dmCategory);
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingCategoryCodeMap.get(dmCategory.getDmCategory()) != null, importTracker);
                    if (!isNull(operationType)) {
                        try {
                            saveOrUpdateDmCategory(dmCategory, currentDate, operationType, existingCategoryCodeMap, businessUnitList, importTracker);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                            importTracker.logSaveSuccessful(recordType, dmCategory.getDmCategory(), operationType);
                        } catch (Exception ex) {
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                            importTracker.logException(recordType, dmCategory.getDmCategory(), operationType, ex);
                        }
                    } else {
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }
}
