// LINT_TAG 3AB78CBEBFB8289F23BE125D6941D97321A49E873ACD1289078068424CCFBBBF
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.SrQICCodesDAO;
import com.tiptech.tipqadatamodel.domain.SrQICCodes;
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

@Service(value = "SrQicCodeMigrationService")
public class SrQicCodeMigrationService extends BaseMigrationService {
    final String ImportExportKeyForList = "srQicCodeList";
    final String recordType = "Sr QIC Code";

    @Autowired
    SrQICCodesDAO srQICCodesDAO;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> srQicCodeList, List<String> businessUnitList) {
        srQicCodeList = srQicCodeList.stream().filter(srQicCode -> !exportTracker.getSrQicCodeSet().contains(srQicCode) && !StringHelper.isNullorEmpty(srQicCode)).collect(Collectors.toSet());
        if (!srQicCodeList.isEmpty()) {
            try {
                List<SrQICCodes> sqQicCodeObjList = srQICCodesDAO.getSrQicCodeList(new ArrayList<>(srQicCodeList), businessUnitList);
                exportTracker.getSrQicCodeSet().addAll(srQicCodeList);

                for (SrQICCodes srQICCodes : sqQicCodeObjList) {
                    resultantMigrationDTO.getSrQicCodeList().add(srQICCodes);
                    srQicCodeList.remove(srQICCodes.getQicCode());
                    exportTracker.logExportSuccess(recordType, srQICCodes.getQicCode());
                }
                for (String srQICCodes : srQicCodeList) {
                    exportTracker.logNotFound(recordType, srQICCodes);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", srQicCodeList), ex);
                throw ex;
            }
        }
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getSrQicCodeList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                Map<String, SrQICCodes> existingCodeMap = getExistingSrQICodesMap(resultantMigrationDTO.getSrQicCodeList(), businessUnitList);

                for (SrQICCodes code : resultantMigrationDTO.getSrQicCodeList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingCodeMap.get(code.getQicCode()) != null, importTracker);
                    RecordAndStatus<SrQICCodes> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getSrQicCodesMap(), code.getQicCode(), code);
                    if (!isNull(operationType)) {
                        try {
                            code.setDateRevised(currentDate);
                            code.setRevisedBy(userInfo.getLoginId());
                            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                                SrQICCodes previousRecord = existingCodeMap.get(code.getQicCode());
                                code.setQicCodesPk(previousRecord.getQicCodesPk());
                                code.setBusinessUnit(previousRecord.getBusinessUnit());
                            } else {
                                code.setQicCodesPk(0);
                                code.setBusinessUnit(userInfo.getBusinessUnit());
                            }
                            srQICCodesDAO.saveOrUpdate(code);
                            importTracker.logSaveSuccessful(recordType, code.getQicCode(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, code.getQicCode(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, code.getQicCode());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private Map<String, SrQICCodes> getExistingSrQICodesMap(List<SrQICCodes> srQICCodesList, List<String> businessUnitList) {
        List<SrQICCodes> existingList = srQICCodesDAO.getSrQicCodeList(
                srQICCodesList.stream().map(SrQICCodes::getQicCode).collect(Collectors.toList()),
                businessUnitList
        );
        Map<String, SrQICCodes> existingMap = new HashMap<>();
        if (!isNull(existingList)) {
            existingMap = ListUtils.listToMap(existingList, SrQICCodes::getQicCode);
        }
        return existingMap;
    }
}
