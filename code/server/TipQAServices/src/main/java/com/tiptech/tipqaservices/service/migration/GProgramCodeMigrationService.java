// LINT_TAG BF6AF273878B017A6BDBE879BE6A13AB715402187DDA1765CFCFC6B2ECE3E974
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.ProgramDAO;
import com.tiptech.tipqadatamodel.domain.GProgramCode;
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

@Service(value = "GProgramCodeMigrationService")
public class GProgramCodeMigrationService extends BaseMigrationService {
    final String recordType = "Program Code";
    final String ImportExportKeyForList = "gProgramCodeList";

    @Autowired
    ProgramDAO programDAO;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> programCodes, List<String> businessUnitList) {
        Set<String> newProgramCodes = programCodes.stream().filter(programCode -> !exportTracker.getProgramCodeSet().contains(programCode) && !StringHelper.isNullorEmpty(programCode)).collect(Collectors.toSet());
        if (!newProgramCodes.isEmpty()) {
            try {
                List<GProgramCode> programCodeObjList = programDAO.getGProgramCodeList(new ArrayList<>(newProgramCodes), businessUnitList);
                exportTracker.getProgramCodeSet().addAll(newProgramCodes);
                for (GProgramCode programCode : programCodeObjList) {
                    resultantMigrationDTO.getgProgramCodeList().add(programCode);
                    newProgramCodes.remove(programCode.getProgramCode());
                    exportTracker.logExportSuccess(recordType, programCode.getProgramCode());
                }
                for (String programCode : newProgramCodes) {
                    exportTracker.logNotFound(recordType, programCode);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", newProgramCodes), ex);
                throw ex;
            }
        }
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getgProgramCodeList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                Map<String, GProgramCode> existingProgramCode = getExistingProgramCodeMap(resultantMigrationDTO.getgProgramCodeList(), businessUnitList);
                for (GProgramCode programCode : resultantMigrationDTO.getgProgramCodeList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingProgramCode.get(programCode.getProgramCode()) != null, importTracker);
                    RecordAndStatus<GProgramCode> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getProgramCodeMap(), programCode.getProgramCode(), programCode);
                    if (!isNull(operationType)) {
                        try {
                            programCode.setDateRevised(currentDate);
                            programCode.setRevisedBy(userInfo.getLoginId());
                            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                                GProgramCode previousRecord = existingProgramCode.get(programCode.getProgramCode());
                                programCode.setGProgramCodePk(previousRecord.getGProgramCodePk());
                                programCode.setBusinessUnit(previousRecord.getBusinessUnit());
                            } else {
                                programCode.setGProgramCodePk(0);
                                programCode.setBusinessUnit(userInfo.getBusinessUnit());
                            }
                            programDAO.saveOrUpdate(programCode);
                            importTracker.logSaveSuccessful(recordType, programCode.getProgramCode(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, programCode.getProgramCode(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, programCode.getProgramCode());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private Map<String, GProgramCode> getExistingProgramCodeMap(List<GProgramCode> programCodesList, List<String> businessUnitList) {
        List<GProgramCode> existingList = programDAO.getGProgramCodeList(
                programCodesList.stream().map(GProgramCode::getProgramCode).collect(Collectors.toList()),
                businessUnitList);
        Map<String, GProgramCode> existingMap = new HashMap<>();
        if (!isNull(existingList)) {
            existingMap = ListUtils.listToMap(existingList, GProgramCode::getProgramCode);
        }
        return existingMap;
    }
}
