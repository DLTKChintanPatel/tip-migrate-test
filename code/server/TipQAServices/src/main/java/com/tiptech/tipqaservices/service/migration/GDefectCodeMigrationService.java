// LINT_TAG 8A461C264547204A61B6D444EEB5E1A567CD32F279FAFF6863455B8555D0B2C
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.DefectCodesDAO;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "GDefectCodeMigrationService")
public class GDefectCodeMigrationService extends BaseMigrationService {
    final String recordType = "Defect Code";
    final String ImportExportKeyForList = "defectCodesList";

    @Autowired
    DefectCodesDAO defectCodesDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                 List<String> defectCodes, List<String> businessUnitList) {
        boolean isSuccess = true;
        if (defectCodes.isEmpty()) {
            return isSuccess;
        }

        List<String> newDefectCodes = defectCodes.stream()
                .filter(item -> !exportTracker.getDefectCodeSet().contains(item))
                .collect(Collectors.toList());

        exportTracker.getApprovalGroupSet().addAll(newDefectCodes);
        try {
            List<GDefectCodes> defectCodeList = defectCodesDAO.getDefectCodeList(newDefectCodes, businessUnitList);
            resultantMigrationDTO.setDefectCodesList(defectCodeList);
        } catch (Exception ex) {
            ex.printStackTrace();
            isSuccess = false;
        }
        return  isSuccess;
    }

    private Map<String, GDefectCodes> getExistingDefectCodeMap(List<GDefectCodes> defectCodeToExportList, List<String> businessUnitList) {
        List<String> defectCodes = defectCodeToExportList.stream().map(GDefectCodes::getDefectCode).collect(Collectors.toList());
        List<GDefectCodes> existingDefectCodes = defectCodesDAO.getDefectCodeList(defectCodes, businessUnitList);
        Map<String, GDefectCodes> existingDefectCodeMap = new HashMap<>();
        if (!isNull(existingDefectCodes)) {
            existingDefectCodeMap = existingDefectCodes.stream().collect(Collectors.toMap(GDefectCodes::getDefectCode, Function.identity()));
        }
        return existingDefectCodeMap;
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getDefectCodesList())
                && !resultantMigrationDTO.getDefectCodesList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            Date currentDate = dateUtils.getCurrentDBDate();
            Map<String, GDefectCodes> existingDefectCodeMap = getExistingDefectCodeMap(resultantMigrationDTO.getDefectCodesList(), businessUnitList);

            for (GDefectCodes defectCode : resultantMigrationDTO.getDefectCodesList()) {
                ImportTracker.OPERATION_TYPE operationType = getOperationType(existingDefectCodeMap.get(defectCode.getDefectCode()) != null, importTracker);
                if (!isNull(operationType)) {
                    try {
                        defectCode.setDateRevised(currentDate);
                        defectCode.setRevisedBy(userInfo.getLoginId());
                        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                            GDefectCodes previousRecord = existingDefectCodeMap.get(defectCode.getDefectCode());
                            defectCode.setGDefectCodesPk(previousRecord.getGDefectCodesPk());
                            defectCode.setBusinessUnit(previousRecord.getBusinessUnit());
                        } else {
                            defectCode.setGDefectCodesPk(0);
                            defectCode.setBusinessUnit(userInfo.getBusinessUnit());
                        }
                        defectCodesDAO.saveOrUpdate(defectCode);
                    } catch (Exception ex) {
                        importTracker.logException(recordType, defectCode.getDefectCode(), operationType, ex);
                    }
                }
            }
        }
    }
}
