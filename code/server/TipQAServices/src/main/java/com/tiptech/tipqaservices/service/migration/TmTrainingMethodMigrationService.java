// LINT_TAG 257E9FC68DB45ED741BD3965194CB596EA2BF6978D3FF89A3C6DD8AA4E420B0C
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.TmCodeMaintDAO;
import com.tiptech.tipqadatamodel.domain.TmTrainingMethod;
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

@Service(value = "TmTrainingMethodMigrationService")
public class TmTrainingMethodMigrationService extends BaseMigrationService {
    final String recordType = "TM Training Method";
    final String ImportExportKeyForList = "tmTrainingMethodList";

    @Autowired
    TmCodeMaintDAO tmCodeMaintDAO;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> trainingMethods, List<String> businessUnitList) {
        Set<String> newTrainingMethods = trainingMethods.stream().filter(x -> !exportTracker.getTrainingMethodSet().contains(x) && !StringHelper.isNullorEmpty(x)).collect(Collectors.toSet());
        if (!newTrainingMethods.isEmpty()) {
            try {
                List<TmTrainingMethod> trainingMethodObjList = tmCodeMaintDAO.getTmTrainingMethodList(new ArrayList<>(newTrainingMethods), businessUnitList);
                exportTracker.getTrainingMethodSet().addAll(newTrainingMethods);
                for (TmTrainingMethod trainingMethod : trainingMethodObjList) {
                    resultantMigrationDTO.getTmTrainingMethodList().add(trainingMethod);
                    newTrainingMethods.remove(trainingMethod.getTrainingMethod());
                    exportTracker.logExportSuccess(recordType, trainingMethod.getTrainingMethod());
                }
                for (String trainingMethod : newTrainingMethods) {
                    exportTracker.logNotFound(recordType, trainingMethod);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", newTrainingMethods), ex);
                throw ex;
            }
        }
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getTmTrainingMethodList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                Map<String, TmTrainingMethod> existingTrainingMethod = getExistingTrainingMethodMap(resultantMigrationDTO.getTmTrainingMethodList(), businessUnitList);
                for (TmTrainingMethod trainingMethod : resultantMigrationDTO.getTmTrainingMethodList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingTrainingMethod.get(trainingMethod.getTrainingMethod()) != null, importTracker);
                    RecordAndStatus<TmTrainingMethod> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getTrainingMethodMap(), trainingMethod.getTrainingMethod(), trainingMethod);
                    if (!isNull(operationType)) {
                        try {
                            trainingMethod.setDateRevised(currentDate);
                            trainingMethod.setRevisedBy(userInfo.getLoginId());
                            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                                TmTrainingMethod previousRecord = existingTrainingMethod.get(trainingMethod.getTrainingMethod());
                                trainingMethod.setTmTrainingMethodPk(previousRecord.getTmTrainingMethodPk());
                                trainingMethod.setBusinessUnit(previousRecord.getBusinessUnit());
                            } else {
                                trainingMethod.setTmTrainingMethodPk(0);
                                trainingMethod.setBusinessUnit(userInfo.getBusinessUnit());
                            }
                            tmCodeMaintDAO.saveOrUpdate(trainingMethod);
                            importTracker.logSaveSuccessful(recordType, trainingMethod.getTrainingMethod(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, trainingMethod.getTrainingMethod(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, trainingMethod.getTrainingMethod());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private Map<String, TmTrainingMethod> getExistingTrainingMethodMap(List<TmTrainingMethod> trainingMethodsList, List<String> businessUnitList) {
        List<TmTrainingMethod> existingList = tmCodeMaintDAO.getTmTrainingMethodList(
                trainingMethodsList.stream().map(TmTrainingMethod::getTrainingMethod).collect(Collectors.toList()),
                businessUnitList);
        Map<String, TmTrainingMethod> existingMap = new HashMap<>();
        if (!isNull(existingList)) {
            existingMap = ListUtils.listToMap(existingList, TmTrainingMethod::getTrainingMethod);
        }
        return existingMap;
    }
}
