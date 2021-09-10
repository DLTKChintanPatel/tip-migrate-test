// LINT_TAG 51ACA5BB53602F73B5D833B708C1EF851A934AA463312FB9AE7F8932F3925950
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.TmCodeMaintDAO;
import com.tiptech.tipqadatamodel.domain.GInspSkillClass;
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

@Service(value = "GInspSkillClassMigrationService")
public class GInspSkillClassMigrationService extends BaseMigrationService {
    final String recordType = "Skill Classification";
    final String ImportExportKeyForList = "skillClassificationList";

    @Autowired
    TmCodeMaintDAO tmCodeMaintDAO;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> skillClasses, List<String> businessUnitList) {
        Set<String> newSkillClasses = skillClasses.stream().filter(x -> !exportTracker.getSkillClassSet().contains(x) && !StringHelper.isNullorEmpty(x)).collect(Collectors.toSet());
        if (!newSkillClasses.isEmpty()) {
            try {
                List<GInspSkillClass> skillClassList = tmCodeMaintDAO.getGInspSkillClassList(new ArrayList<>(newSkillClasses), businessUnitList);
                exportTracker.getSkillClassSet().addAll(newSkillClasses);
                for (GInspSkillClass skillClass : skillClassList) {
                    resultantMigrationDTO.getSkillClassList().add(skillClass);
                    exportTracker.logExportSuccess(recordType, skillClass.getSkillClass());
                    newSkillClasses.remove(skillClass.getSkillClass());
                }
                for (String skillClass : newSkillClasses) {
                    exportTracker.logNotFound(recordType, skillClass);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", newSkillClasses), ex);
                throw ex;
            }
        }
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getSkillClassList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                Map<String, GInspSkillClass> existingSkillClassMap = getExistingSkillClassMap(resultantMigrationDTO.getSkillClassList(), businessUnitList);
                for (GInspSkillClass skillClass : resultantMigrationDTO.getSkillClassList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingSkillClassMap.get(skillClass.getSkillClass()) != null, importTracker);
                    RecordAndStatus<GInspSkillClass> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getSkillClassMap(), skillClass.getSkillClass(), skillClass);
                    if (!isNull(operationType)) {
                        try {
                            skillClass.setDateRevised(currentDate);
                            skillClass.setRevisedBy(userInfo.getLoginId());
                            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                                GInspSkillClass previousRecord = existingSkillClassMap.get(skillClass.getSkillClass());
                                skillClass.setGInspSkillClassPk(previousRecord.getGInspSkillClassPk());
                                skillClass.setBusinessUnit(previousRecord.getBusinessUnit());
                            } else {
                                skillClass.setGInspSkillClassPk(0);
                                skillClass.setBusinessUnit(userInfo.getBusinessUnit());
                            }
                            tmCodeMaintDAO.saveOrUpdate(skillClass);
                            importTracker.logSaveSuccessful(recordType, skillClass.getSkillClass(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, skillClass.getSkillClass(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, skillClass.getSkillClass());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private Map<String, GInspSkillClass> getExistingSkillClassMap(List<GInspSkillClass> skillClassList, List<String> businessUnitList) {
        List<GInspSkillClass> existingList = tmCodeMaintDAO.getGInspSkillClassList(
                skillClassList.stream().map(GInspSkillClass::getSkillClass).collect(Collectors.toList()),
                businessUnitList
        );
        Map<String, GInspSkillClass> existingMap = new HashMap<>();
        if (!isNull(existingList)) {
            existingMap = ListUtils.listToMap(existingList, GInspSkillClass::getSkillClass);
        }
        return existingMap;
    }
}
