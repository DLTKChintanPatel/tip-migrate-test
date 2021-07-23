// LINT_TAG B7BA5AF8EA43CBC7AC6DB6CE0B8D8ADB8E6120C7DE452152D5841B6E41A3BF63
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.stereotype.Service;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.dao.GCauseCodesDAO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import org.springframework.beans.factory.annotation.Autowired;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;

import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "GCauseCodeMigrationService")
public class GCauseCodeMigrationService extends BaseMigrationService {
    final String recordType = "Cause Code";
    final String ImportExportKeyForList = "gCauseCodesList";

    @Autowired
    private GCauseCodesDAO gCauseCodesDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, String moduleType, Set<String> causeCodes, List<String> businessUnitList) {
        boolean success = true;
        Set<String> filteredCauseCodes = causeCodes.stream().filter(causeCode -> !exportTracker.getCauseCodeSet().contains(causeCode)).collect(Collectors.toSet());
        if (!filteredCauseCodes.isEmpty()) {
            try {
                List<GCauseCodes> gCauseCodesList = gCauseCodesDAO.getGCauseCodesList(new ArrayList<>(filteredCauseCodes), businessUnitList, null);
                for (GCauseCodes gCauseCodes : gCauseCodesList) {
                    resultantMigrationDTO.getgCauseCodesList().add(gCauseCodes);
                    exportTracker.getCauseCodeSet().add(gCauseCodes.getCauseCode());
                    filteredCauseCodes.remove(gCauseCodes.getCauseCode());
                }
                for (String causeCode : filteredCauseCodes) {
                    exportTracker.logExportFailure(recordType, causeCode + ", " + moduleType, null);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", filteredCauseCodes), ex);
                success = false;
            }
        }
        return success;
    }

    private Map<String, GCauseCodes> getExistingCauseCodeMap(List<GCauseCodes> causeCodesToExportList, List<String> businessUnitList) {
        List<String> causeCodes = causeCodesToExportList.stream().map(GCauseCodes::getCauseCode).collect(Collectors.toList());
        List<GCauseCodes> exisitingCauseCodeList = gCauseCodesDAO.getGCauseCodesList(causeCodes, businessUnitList, null);
        Map<String, GCauseCodes> existingCauseCodeMap = new HashMap<>();
        if (!isNull(exisitingCauseCodeList)) {
            existingCauseCodeMap = exisitingCauseCodeList.stream().collect(Collectors.toMap(GCauseCodes::getCauseCode, Function.identity()));
        }
        return existingCauseCodeMap;
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !isNull(resultantMigrationDTO.getgCauseCodesList()) && !resultantMigrationDTO.getgCauseCodesList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            Date currentDate = dateUtils.getCurrentDBDate();
            Map<String, GCauseCodes> existingCauseCodeMap = getExistingCauseCodeMap(resultantMigrationDTO.getgCauseCodesList(), businessUnitList);
            for (GCauseCodes gCauseCodes : resultantMigrationDTO.getgCauseCodesList()) {
                ImportTracker.OPERATION_TYPE operationType = getOperationType(existingCauseCodeMap.get(gCauseCodes.getCauseCode()) != null, importTracker);
                if (!isNull(operationType)) {
                    try {
                        gCauseCodes.setDateRevised(currentDate);
                        gCauseCodes.setRevisedBy(userInfo.getLoginId());
                        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                            gCauseCodes.setGCauseCodesPk(existingCauseCodeMap.get(gCauseCodes.getCauseCode()).getGCauseCodesPk());
                        } else {
                            gCauseCodes.setGCauseCodesPk(0);
                        }
                        gCauseCodesDAO.saveOrUpdate(gCauseCodes);
                    } catch (Exception ex) {
                        importTracker.logException(recordType, gCauseCodes.getCauseCode(), operationType, ex);
                    }
                }
            }
        }
    }
}
