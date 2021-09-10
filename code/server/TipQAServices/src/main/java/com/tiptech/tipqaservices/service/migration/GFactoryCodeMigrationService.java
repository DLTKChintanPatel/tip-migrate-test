// LINT_TAG C98477FA0404BB13D8FB2B3A36F581CE6AA47FF49967FB3BE5E72DB8E5113B82
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.FactoryDAO;
import com.tiptech.tipqadatamodel.domain.GFactoryCode;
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

@Service(value = "GFactoryCodeMigrationService")
public class GFactoryCodeMigrationService extends BaseMigrationService {
    final String recordType = "Factory Code";
    final String ImportExportKeyForList = "gFactoryCodeList";

    @Autowired
    private FactoryDAO factoryDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, String moduleType, Set<String> factoryCodes, List<String> businessUnitList) {
        boolean success = true;
        Set<String> filteredFactoryCodes = factoryCodes.stream().filter(factoryCode -> !exportTracker.getFactoryCodeSet().contains(factoryCode) && !StringHelper.isNullorEmpty(factoryCode)).collect(Collectors.toSet());
        if (!filteredFactoryCodes.isEmpty()) {
            try {
                List<GFactoryCode> gFactoryCodeList = factoryDAO.getFactoryCodeList(new ArrayList<>(filteredFactoryCodes), businessUnitList);
                exportTracker.getFactoryCodeSet().addAll(filteredFactoryCodes);
                for (GFactoryCode factoryCode : gFactoryCodeList) {
                    resultantMigrationDTO.getgFactoryCodeList().add(factoryCode);
                    filteredFactoryCodes.remove(factoryCode.getFactoryCode());
                    exportTracker.logExportSuccess(recordType, factoryCode.getFactoryCode() + ", " + moduleType);
                }
                for (String factoryCode : filteredFactoryCodes) {
                    exportTracker.logNotFound(recordType, factoryCode + ", " + moduleType);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", filteredFactoryCodes), ex);
                success = false;
            }
        }
        return success;
    }

    private Map<String, GFactoryCode> getExistingFactoryCodeMap(List<GFactoryCode> factoryCodesToExportList, List<String> businessUnitList) {
        List<String> factoryCodes = factoryCodesToExportList.stream().map(GFactoryCode::getFactoryCode).collect(Collectors.toList());
        List<GFactoryCode> existingFactoryCodeList = factoryDAO.getFactoryCodeList(factoryCodes, businessUnitList);
        Map<String, GFactoryCode> existingFactoryCodeMap = new HashMap<>();
        if (!isNull(existingFactoryCodeList)) {
            existingFactoryCodeMap = ListUtils.listToMap(existingFactoryCodeList, GFactoryCode::getFactoryCode);
        }
        return existingFactoryCodeMap;
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getgFactoryCodeList())
                && !resultantMigrationDTO.getgFactoryCodeList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                Map<String, GFactoryCode> existingFactoryCodeMap = getExistingFactoryCodeMap(resultantMigrationDTO.getgFactoryCodeList(), businessUnitList);

                for (GFactoryCode gFactoryCode : resultantMigrationDTO.getgFactoryCodeList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingFactoryCodeMap.get(gFactoryCode.getFactoryCode()) != null, importTracker);
                    RecordAndStatus<GFactoryCode> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getFactoryCodeMap(), gFactoryCode.getFactoryCode(), gFactoryCode);
                    if (!isNull(operationType)) {
                        try {
                            gFactoryCode.setDateRevised(currentDate);
                            gFactoryCode.setRevisedBy(userInfo.getLoginId());
                            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                                GFactoryCode previousRecord = existingFactoryCodeMap.get(gFactoryCode.getFactoryCode());
                                gFactoryCode.setGFactoryCodePk(previousRecord.getGFactoryCodePk());
                                gFactoryCode.setBusinessUnit(previousRecord.getBusinessUnit());
                            } else {
                                gFactoryCode.setGFactoryCodePk(0);
                                gFactoryCode.setBusinessUnit(userInfo.getBusinessUnit());
                            }
                            factoryDAO.saveOrUpdate(gFactoryCode);
                            importTracker.logSaveSuccessful(recordType, gFactoryCode.getFactoryCode(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, gFactoryCode.getFactoryCode(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, gFactoryCode.getFactoryCode());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }
}
