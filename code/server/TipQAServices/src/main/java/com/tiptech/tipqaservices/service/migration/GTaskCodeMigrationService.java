// LINT_TAG DE35685F5E688B79E7D96AEE97704DAA512DDB199ECA12A0BEDBB40EE772EC
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.service.MemoService;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.stereotype.Service;
import com.tiptech.tipqadatamodel.dao.GTaskCodeDAO;
import com.tiptech.tipqadatamodel.domain.GTaskCode;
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

@Service(value = "GTaskCodeMigrationService")
public class GTaskCodeMigrationService extends BaseMigrationService {
    final String recordType = "Task Code";
    final String ImportExportKeyForList = "gTaskCodeList";

    @Autowired
    private GTaskCodeDAO gTaskCodeDAO;

    @Autowired
    private MemoService memoService;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, String moduleType, Set<String> taskCodes, List<String> businessUnitList) {
        boolean success = true;
        Set<String> filteredTaskCodes = taskCodes.stream().filter(taskCode -> !exportTracker.getTaskCodeSet().contains(taskCode)).collect(Collectors.toSet());
        if (!filteredTaskCodes.isEmpty()) {
            try {
                List<GTaskCode> gTaskCodeList = gTaskCodeDAO.getGTaskCodeList(new ArrayList<>(filteredTaskCodes), businessUnitList, null);
                for (GTaskCode gTaskCode : gTaskCodeList) {

                    MemoResponseDTO resp = memoService.getMemoText(new MemoRequestDTO("G", gTaskCode.getRStatus(), gTaskCode.getTaskPlanMtsn()), gTaskCode.getBusinessUnit());
                    gTaskCode.setStringTaskPlanMtsn(resp.getMemoHtml());

                    resultantMigrationDTO.getgTaskCodeList().add(gTaskCode);
                    exportTracker.getTaskCodeSet().add(gTaskCode.getTaskCode());
                    filteredTaskCodes.remove(gTaskCode.getTaskCode());
                    exportTracker.logExportSuccess(recordType, gTaskCode.getTaskCode() + ", " + moduleType);
                }
                for (String taskCode : filteredTaskCodes) {
                    exportTracker.logExportFailure(recordType, taskCode + ", " + moduleType, null);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", filteredTaskCodes), ex);
                success = false;
            }
        }
        return success;
    }

    private Map<String, GTaskCode> getExistingTaskCodeMap(List<GTaskCode> taskCodeToExportList, List<String> businessUnitList) {
        List<String> taskCodes = taskCodeToExportList.stream().map(GTaskCode::getTaskCode).collect(Collectors.toList());
        List<GTaskCode> existingTaskCodeList = gTaskCodeDAO.getGTaskCodeList(taskCodes, businessUnitList, null);
        Map<String, GTaskCode> existingTaskCodeMap = new HashMap<>();
        if (!isNull(existingTaskCodeList)) {
            existingTaskCodeMap = existingTaskCodeList.stream().collect(Collectors.toMap(GTaskCode::getTaskCode, Function.identity()));
        }
        return existingTaskCodeMap;
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getgTaskCodeList())
                && !resultantMigrationDTO.getgTaskCodeList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            Date currentDate = dateUtils.getCurrentDBDate();
            Map<String, GTaskCode> existingTaskCodeMap = getExistingTaskCodeMap(resultantMigrationDTO.getgTaskCodeList(), businessUnitList);

            for (GTaskCode gTaskCode : resultantMigrationDTO.getgTaskCodeList()) {
                ImportTracker.OPERATION_TYPE operationType = getOperationType(existingTaskCodeMap.get(gTaskCode.getTaskCode()) != null, importTracker);
                if (!isNull(operationType)) {
                    try {
                        gTaskCode.setDateModified(currentDate);
                        gTaskCode.setWhoModified(userInfo.getLoginId());
                        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                            gTaskCode.setBusinessUnit(existingTaskCodeMap.get(gTaskCode.getTaskCode()).getBusinessUnit());
                        } else {
                            gTaskCode.setBusinessUnit(userInfo.getBusinessUnit());
                        }
                        gTaskCode.setTaskPlanMtsn(memoService.saveMemoHtml(
                                "G",
                                gTaskCode.getBusinessUnit(),
                                gTaskCode.getStringTaskPlanMtsn(),
                                gTaskCode.getTaskPlanMtsn()));

                        gTaskCodeDAO.saveOrUpdate(gTaskCode);
                        importTracker.logSaveSuccessful(recordType, gTaskCode.getTaskCode(), operationType);
                    } catch (Exception ex) {
                        importTracker.logException(recordType, gTaskCode.getTaskCode(), operationType, ex);
                    }
                }
            }
        }
    }
}
