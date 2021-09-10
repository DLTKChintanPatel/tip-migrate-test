// LINT_TAG 805EF99CCACA013B873634D6585927F4D3051DE14DA37915D3B57C2690D19628
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GtToolFamilyDAO;
import com.tiptech.tipqadatamodel.domain.GtToolFamily;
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

@Service(value = "GtToolFamilyMigrationService")
public class GtToolFamilyMigrationService extends BaseMigrationService {
    final String recordType = "GT Asset/Tool Family";
    final String ImportExportKeyForList = "gtToolFamilyList";
    
    @Autowired
    private GtToolFamilyDAO gtToolFamilyDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    public static String getKey(GtToolFamily toolFamily) {
        return toolFamily.getToolFamily();
    }
    
    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> toolFamily, List<String> businessUnitList) {
        boolean success = true;
        Set<String> filteredToolFamily = toolFamily.stream().filter(tool -> !exportTracker.getGtToolFamilySet().contains(tool) && !StringHelper.isNullorEmpty(tool)).collect(Collectors.toSet());
        if (!filteredToolFamily.isEmpty()) {
            try {
                List<GtToolFamily> gtToolFamilyList = gtToolFamilyDAO.getGtToolFamilyList(new ArrayList<>(filteredToolFamily), businessUnitList, null);
                for (GtToolFamily gtToolFamily : gtToolFamilyList) {
                    resultantMigrationDTO.getGtToolFamilyList().add(gtToolFamily);
                    exportTracker.getGtToolFamilySet().add(gtToolFamily.getToolFamily());
                    filteredToolFamily.remove(gtToolFamily.getToolFamily());
                    exportTracker.logExportSuccess(recordType, gtToolFamily.getToolFamily() + ", GT");
                }
                for (String tool : filteredToolFamily) {
                    exportTracker.logNotFound(recordType, tool + ", GT");
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(GT)", String.join(", ", filteredToolFamily), ex);
                throw ex;
            }
        }
        return success;
    }

    private Map<String, GtToolFamily> getExistingToolFamilyMap(List<GtToolFamily> toolFamilyToExportList, List<String> businessUnitList) {
        List<String> toolFamilies = toolFamilyToExportList.stream().map(GtToolFamily::getToolFamily).collect(Collectors.toList());
        List<GtToolFamily> existingGtToolFamilytList = gtToolFamilyDAO.getGtToolFamilyList(toolFamilies, businessUnitList, null);
        Map<String, GtToolFamily> existingToolFamilyMap = new HashMap<>();
        if (!isNull(existingGtToolFamilytList)) {
            existingToolFamilyMap = ListUtils.listToMap(existingGtToolFamilytList, GtToolFamily::getToolFamily);
        }
        return existingToolFamilyMap;
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getGtToolFamilyList())
                && !resultantMigrationDTO.getGtToolFamilyList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                Map<String, GtToolFamily> existingToolFamilyMap = getExistingToolFamilyMap(resultantMigrationDTO.getGtToolFamilyList(), businessUnitList);
                for (GtToolFamily gtToolFamily : resultantMigrationDTO.getGtToolFamilyList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingToolFamilyMap.get(gtToolFamily.getToolFamily()) != null, importTracker);
                    RecordAndStatus<GtToolFamily> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getGtToolFamilyMap(), getKey(gtToolFamily), gtToolFamily);
                    if (!isNull(operationType)) {
                        try {
                            gtToolFamily.setDateModified(currentDate);
                            gtToolFamily.setWhoModified(userInfo.getLoginId());
                            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                                GtToolFamily previousRecord = existingToolFamilyMap.get(gtToolFamily.getToolFamily());
                                gtToolFamily.setGtToolFamilyPk(previousRecord.getGtToolFamilyPk());
                                gtToolFamily.setRevision(previousRecord.getRevision() + 1);
                                gtToolFamily.setBusinessUnit(previousRecord.getBusinessUnit());
                            } else {
                                gtToolFamily.setGtToolFamilyPk(0);
                                gtToolFamily.setRevision(1);
                                gtToolFamily.setBusinessUnit(userInfo.getBusinessUnit());
                            }
                            gtToolFamilyDAO.saveOrUpdate(gtToolFamily);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                            importTracker.logSaveSuccessful(recordType, gtToolFamily.getToolFamily(), operationType);
                        } catch (Exception ex) {
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                            importTracker.logException(recordType, gtToolFamily.getToolFamily(), operationType, ex);
                        }
                    } else {
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        importTracker.logDuplicate(recordType, gtToolFamily.getToolFamily());
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }
}
