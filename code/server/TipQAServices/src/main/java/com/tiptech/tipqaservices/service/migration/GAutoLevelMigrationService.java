// LINT_TAG A5043E7363B2E1414265A3D237E6E699BFF862215D405F855838B37E1DCFC162
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GAutoLevelDAO;
import com.tiptech.tipqadatamodel.domain.GAutoLevel;
import com.tiptech.tipqadatamodel.domain.GAutoLevelExt;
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
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "GAutoLevelMigrationService")
public class GAutoLevelMigrationService extends BaseMigrationService {
    final String ImportExportKeyForList = "gAutoLevelList";
    final String recordType = "Auto Level";

    @Autowired
    GAutoLevelDAO gAutoLevelDAO;

    @Autowired
    GSamplePlanMigrationService gSamplePlanMigrationService;

    @Autowired
    GSampleLevelMigrationService gSampleLevelMigrationService;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, String moduleType, Set<String> autoLevelList, List<String> businessUnitList) {
        autoLevelList = autoLevelList.stream().filter(autoLevel -> !exportTracker.getgAutoLevelSet().contains(autoLevel) && !StringHelper.isNullorEmpty(autoLevel)).collect(Collectors.toSet());
        if (!autoLevelList.isEmpty()) {
            try {
                Set<String> sampleMethods = new HashSet<>();
                Set<String> inspectionLevels = new HashSet<>();
                List<GAutoLevel> gAutoLevelObjList = gAutoLevelDAO.getAutoLevelList(new ArrayList<>(autoLevelList), businessUnitList);
                exportTracker.getgAutoLevelSet().addAll(autoLevelList);
                for (GAutoLevel autoLevel : gAutoLevelObjList) {
                    resultantMigrationDTO.getgAutoLevelList().add(autoLevel);
                    autoLevelList.remove(autoLevel.getAutoLevel());
                    sampleMethods.add(autoLevel.getPlanCode());
                    inspectionLevels.add(autoLevel.getInspectionLevel());
                    exportTracker.logExportSuccess(recordType + "(" + moduleType + ")", autoLevel.getAutoLevel());
                }
                for (String autoLevel : autoLevelList) {
                    exportTracker.logNotFound(recordType, autoLevel + ", " + moduleType);
                }
                gSamplePlanMigrationService.exportBatch(resultantMigrationDTO, exportTracker, moduleType, sampleMethods, businessUnitList);
                gSampleLevelMigrationService.exportBatch(resultantMigrationDTO, exportTracker, moduleType, inspectionLevels, businessUnitList);
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", autoLevelList), ex);
                throw ex;
            }
        }
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getgAutoLevelList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                Map<String, GAutoLevel> existingAutoLevels = getExistingAutoLevels(resultantMigrationDTO.getgAutoLevelList(), businessUnitList);
                gSamplePlanMigrationService.importBatch(importTracker, resultantMigrationDTO);
                gSampleLevelMigrationService.importBatch(importTracker, resultantMigrationDTO);

                for (GAutoLevel autoLevel : resultantMigrationDTO.getgAutoLevelList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingAutoLevels.get(autoLevel.getAutoLevel()) != null, importTracker);
                    RecordAndStatus<GAutoLevel> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getgAutoLevelMap(), autoLevel.getAutoLevel(), autoLevel);
                    if (!isNull(operationType)) {
                        try {
                            if (importedRecordPassed(importTracker.getRecordMapForImport().getgSamplePlanMap(), autoLevel.getPlanCode())) {
                                importGAutoLevel(autoLevel, currentDate, importTracker, operationType, existingAutoLevels);
                                importTracker.logSaveSuccessful(recordType, autoLevel.getAutoLevel(), operationType);
                                recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                            } else {
                                recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                            }
                        } catch (Exception ex) {
                            importTracker.logException(recordType, autoLevel.getAutoLevel(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, autoLevel.getAutoLevel());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private Map<String, GAutoLevel> getExistingAutoLevels(List<GAutoLevel> gAutoLevelList, List<String> businessUnitList) {
        List<GAutoLevel> existingLevels = gAutoLevelDAO.getAutoLevelList(
                gAutoLevelList.stream().map(GAutoLevel::getAutoLevel).collect(Collectors.toList()),
                businessUnitList
        );
        Map<String, GAutoLevel> existingMap = new HashMap<>();
        if (!isNull(existingLevels)) {
            existingMap = ListUtils.listToMap(existingLevels, GAutoLevel::getAutoLevel);
        }
        return existingMap;
    }

    private void importGAutoLevel(GAutoLevel gAutoLevel, Date currentDate, ImportTracker importTracker,
                                  ImportTracker.OPERATION_TYPE operationType, Map<String, GAutoLevel> existingAutoLevels) {

        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            GAutoLevel previousRecord = existingAutoLevels.get(gAutoLevel.getAutoLevel());
            gAutoLevel.setGAutoLevelPk(previousRecord.getGAutoLevelPk());
            gAutoLevel.setBusinessUnit(previousRecord.getBusinessUnit());
        } else {
            gAutoLevel.setGAutoLevelPk(0);
            gAutoLevel.setBusinessUnit(userInfo.getBusinessUnit());
        }
        gAutoLevel.setInspectionLevel(
                validateImportedRecord(importTracker.getRecordMapForImport().getgSampleLevelMap(),
                        gAutoLevel.getInspectionLevel(),
                        gAutoLevel.getInspectionLevel())
        );

        GAutoLevelExt ext = isNull(gAutoLevel.getgAutoLevelExt()) ? new GAutoLevelExt() : gAutoLevel.getgAutoLevelExt();
        ext.setGAutoLevelPk(gAutoLevel.getGAutoLevelPk());
        ext.setRevisedBy(userInfo.getLoginId());
        ext.setDateRevised(currentDate);
        ext.setgAutoLevel(gAutoLevel);
        gAutoLevelDAO.saveOrUpdate(gAutoLevel);
    }
}
