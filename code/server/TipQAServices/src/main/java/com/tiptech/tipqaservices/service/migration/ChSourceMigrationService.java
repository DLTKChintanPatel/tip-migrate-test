// LINT_TAG DA7721B8039F710973B0F7FC72F270F4DA6FF716874BB9EF2B31817CD802E84C
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.ChSourceDAO;
import com.tiptech.tipqadatamodel.domain.ChSource;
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

@Service(value = "ChSourceMigrationService")
public class ChSourceMigrationService extends BaseMigrationService {
    final String ImportExportKeyForList = "chSourceList";
    final String recordType = "CH Source";

    @Autowired
    ChSourceDAO chSourceDAO;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> chSourceCodeList, List<String> businessUnitList) {
        chSourceCodeList = chSourceCodeList.stream().filter(chSourceCode -> !exportTracker.getChSourceCodeSet().contains(chSourceCode) && !StringHelper.isNullorEmpty(chSourceCode)).collect(Collectors.toSet());
        if (!chSourceCodeList.isEmpty()) {
            try {
                List<ChSource> chSourceObjList = chSourceDAO.getChSourceCodeList(new ArrayList<>(chSourceCodeList), businessUnitList);
                exportTracker.getChSourceCodeSet().addAll(chSourceCodeList);
                for (ChSource chSource : chSourceObjList) {
                    resultantMigrationDTO.getChSourceCodeList().add(chSource);
                    chSourceCodeList.remove(chSource.getSourceCode());
                    exportTracker.logExportSuccess(recordType, chSource.getSourceCode());
                }
                for (String chSource : chSourceCodeList) {
                    exportTracker.logNotFound(recordType, chSource);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", chSourceCodeList), ex);
                throw ex;
            }
        }
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getChSourceCodeList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                Map<String, ChSource> existingChSource = getExistingChSourceMap(resultantMigrationDTO.getChSourceCodeList(), businessUnitList);
                for (ChSource chSource : resultantMigrationDTO.getChSourceCodeList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingChSource.get(chSource.getSourceCode()) != null, importTracker);
                    RecordAndStatus<ChSource> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getChSourceMap(), chSource.getSourceCode(), chSource);
                    if (!isNull(operationType)) {
                        try {
                            chSource.setDateRevised(currentDate);
                            chSource.setRevisedBy(userInfo.getLoginId());
                            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                                ChSource previousRecord = existingChSource.get(chSource.getSourceCode());
                                chSource.setChSourcePk(previousRecord.getChSourcePk());
                                chSource.setBusinessUnit(previousRecord.getBusinessUnit());
                            } else {
                                chSource.setChSourcePk(0);
                                chSource.setBusinessUnit(userInfo.getBusinessUnit());
                            }
                            chSourceDAO.saveOrUpdate(chSource);
                            importTracker.logSaveSuccessful(recordType, chSource.getSourceCode(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, chSource.getSourceCode(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, chSource.getSourceCode());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private Map<String, ChSource> getExistingChSourceMap(List<ChSource> chSourceList, List<String> businessUnitList) {
        List<ChSource> existingChSourceList = chSourceDAO.getChSourceCodeList(
                chSourceList.stream().map(ChSource::getSourceCode).collect(Collectors.toList()),
                businessUnitList);
        Map<String, ChSource> existingChSource = new HashMap<>();
        if (!isNull(existingChSourceList)) {
            existingChSource = ListUtils.listToMap(existingChSourceList, ChSource::getSourceCode);
        }
        return existingChSource;
    }
}
