// LINT_TAG F46EAB30B4480CD425F949A6CA480A86AE9E66EC0E707B041F945B89021A124F
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.RiskManagementDAO;
import com.tiptech.tipqadatamodel.domain.RskPotAreaOfImpact;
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
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;
import static com.tiptech.tipqaservices.service.migration.NotificationTemplateMigrationService.recordType;
import static java.util.Objects.isNull;

@Service(value = "RskAreaOfImpactMigrationService")
public class RskAreaOfImpactMigrationService extends BaseMigrationService {

    final String ImportExportKeyForList = "rskPotAreaOfImpact";

    @Autowired
    private RiskManagementDAO riskManagementDAO;

    @Autowired
    private UserInfo userInfo;

    public static String getKey(RskPotAreaOfImpact potArea) {
        return potArea.getPotAreaOfImpactName();
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> areasOfImpact, List<String> businessUnitList) {
        Set<String> newAreasOfImpact = areasOfImpact.stream().filter(type -> !exportTracker.getRskPotAreaOfImpactSet().contains(type) && !isNull(type)).collect(Collectors.toSet());
        if (!newAreasOfImpact.isEmpty()) {
            try {
                exportTracker.getRskPotAreaOfImpactSet().addAll(newAreasOfImpact);
                List<RskPotAreaOfImpact> rskPotAreaOfImpactList = riskManagementDAO.getPotentialAreasOfImpactList(new ArrayList(newAreasOfImpact), businessUnitList);
                resultantMigrationDTO.getRskPotAreaOfImpactsList().addAll(rskPotAreaOfImpactList);
            } catch (Exception ex) {
                exportTracker.logExportFailureInBatch(recordType, newAreasOfImpact, ex);
                throw ex;
            }
        }
    }

    private Map<String, RskPotAreaOfImpact> getExistingPotAreaMap(List<RskPotAreaOfImpact> potAreaOfImpactToExportList, List<String> businessUnitList) {
        List<String> potAreaOfImpacts = potAreaOfImpactToExportList.stream().map(RskPotAreaOfImpact::getPotAreaOfImpactName).collect(Collectors.toList());
        List<RskPotAreaOfImpact> potAreaList = riskManagementDAO.getPotentialAreasOfImpactList(potAreaOfImpacts, businessUnitList);
        Map<String, RskPotAreaOfImpact> existingPotAreaOfImpactMap = new HashMap<>();
        if (!isNull(potAreaList)) {
            existingPotAreaOfImpactMap = ListUtils.listToMap(potAreaList, RskPotAreaOfImpact::getPotAreaOfImpactName);
        }
        return existingPotAreaOfImpactMap;
    }

    private void saveOrUpdatePotAreaImpact(RskPotAreaOfImpact potAreaOfImpact,
                                           ImportTracker.OPERATION_TYPE operationType,
                                           Map<String, RskPotAreaOfImpact> existingPotAreaMap,
                                           ImportTracker importTracker) {
        importTracker.logProcessing(recordType, potAreaOfImpact.getPotAreaOfImpactName());
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            RskPotAreaOfImpact previousRecord = existingPotAreaMap.get(potAreaOfImpact.getPotAreaOfImpactName());
            potAreaOfImpact.setRskPotAreaOfImpactPk(previousRecord.getRskPotAreaOfImpactPk());
            potAreaOfImpact.setBusinessUnit(previousRecord.getBusinessUnit());
        } else {
            potAreaOfImpact.setRskPotAreaOfImpactPk(0);
            potAreaOfImpact.setBusinessUnit(userInfo.getBusinessUnit());
        }
        riskManagementDAO.saveOrUpdate(potAreaOfImpact);
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getRskPotAreaOfImpactsList())
                && !resultantMigrationDTO.getRskPotAreaOfImpactsList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Map<String, RskPotAreaOfImpact> existingPotAreaMap = getExistingPotAreaMap(resultantMigrationDTO.getRskPotAreaOfImpactsList(), businessUnitList);
                for (RskPotAreaOfImpact potArea : resultantMigrationDTO.getRskPotAreaOfImpactsList()) {
                    RecordAndStatus recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getRskPotAreaOfImpactMap(), getKey(potArea), potArea);
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingPotAreaMap.get(potArea.getPotAreaOfImpactName()) != null, importTracker);
                    if (!isNull(operationType)) {
                        try {
                            saveOrUpdatePotAreaImpact(potArea, operationType, existingPotAreaMap, importTracker);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                            importTracker.logSaveSuccessful(recordType, potArea.getPotAreaOfImpactName(), operationType);
                        } catch (Exception ex) {
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                            importTracker.logException(recordType, potArea.getPotAreaOfImpactName(), operationType, ex);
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
