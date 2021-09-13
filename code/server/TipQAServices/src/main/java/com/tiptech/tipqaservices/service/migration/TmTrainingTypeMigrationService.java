// LINT_TAG 5C9650143D1BB2DB41B050D78A9BEAEFDE622AA3EF9718EEACAE5F2C8AE9E34F
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.TmCodeMaintDAO;
import com.tiptech.tipqadatamodel.domain.TmTrainingType;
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

@Service(value = "TmTrainingTypeMigrationService")
public class TmTrainingTypeMigrationService extends BaseMigrationService {
    final String recordType = "TM Training Type";
    final String ImportExportKeyForList = "tmTrainingTypeList";

    @Autowired
    TmCodeMaintDAO tmCodeMaintDAO;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> tmTrainingTypes, List<String> businessUnitList) {
        Set<String> newTrainingTypes = tmTrainingTypes.stream().filter(type -> !exportTracker.getTrainingTypeSet().contains(type) && !StringHelper.isNullorEmpty(type)).collect(Collectors.toSet());
        if (!newTrainingTypes.isEmpty()) {
            try {
                List<TmTrainingType> tmTrainingTypeList = tmCodeMaintDAO.getTmTrainingTypeList(new ArrayList<>(newTrainingTypes), businessUnitList);
                exportTracker.getTrainingTypeSet().addAll(newTrainingTypes);
                for (TmTrainingType tmTrainingType : tmTrainingTypeList) {
                    resultantMigrationDTO.getTmTrainingTypeList().add(tmTrainingType);
                    exportTracker.logExportSuccess(recordType, tmTrainingType.getTrainingType());
                    newTrainingTypes.remove(tmTrainingType.getTrainingType());
                }
                for (String tmTrainingType : newTrainingTypes) {
                    exportTracker.logNotFound(recordType, tmTrainingType);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", newTrainingTypes), ex);
                throw ex;
            }
        }
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getTmTrainingTypeList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                Map<String, TmTrainingType> existingTrainingType = getExistingTrainingTypeMap(resultantMigrationDTO.getTmTrainingTypeList(), businessUnitList);
                for (TmTrainingType tmTrainingType : resultantMigrationDTO.getTmTrainingTypeList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingTrainingType.get(tmTrainingType.getTrainingType()) != null, importTracker);
                    RecordAndStatus<TmTrainingType> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getTrainingTypeMap(), tmTrainingType.getTrainingType(), tmTrainingType);
                    if (!isNull(operationType)) {
                        try {
                            tmTrainingType.setDateRevised(currentDate);
                            tmTrainingType.setRevisedBy(userInfo.getLoginId());
                            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                                TmTrainingType previousRecord = existingTrainingType.get(tmTrainingType.getTrainingType());
                                tmTrainingType.setTmTrainingTypePk(previousRecord.getTmTrainingTypePk());
                                tmTrainingType.setBusinessUnit(previousRecord.getBusinessUnit());
                            } else {
                                tmTrainingType.setTmTrainingTypePk(0);
                                tmTrainingType.setBusinessUnit(userInfo.getBusinessUnit());
                            }
                            tmCodeMaintDAO.saveOrUpdate(tmTrainingType);
                            importTracker.logSaveSuccessful(recordType, tmTrainingType.getTrainingType(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, tmTrainingType.getTrainingType(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, tmTrainingType.getTrainingType());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private Map<String, TmTrainingType> getExistingTrainingTypeMap(List<TmTrainingType> tmTrainingTypeList, List<String> businessUnitList) {
        List<TmTrainingType> existingList = tmCodeMaintDAO.getTmTrainingTypeList(
                tmTrainingTypeList.stream().map(TmTrainingType::getTrainingType).collect(Collectors.toList()),
                businessUnitList
        );
        Map<String, TmTrainingType> existingMap = new HashMap<>();
        if (!isNull(existingList)) {
            existingMap = ListUtils.listToMap(existingList, TmTrainingType::getTrainingType);
        }
        return existingMap;
    }
}
