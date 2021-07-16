// LINT_TAG FACCF59B8D8D6F5D9F200D6F3C046D624CE3BB70B4120CAE951A06DDCAC6A791
package com.tiptech.tipqaservices.service.migration;

import org.springframework.stereotype.Service;
import com.tiptech.tipqadatamodel.dao.GTaskCodeDAO;
import com.tiptech.tipqadatamodel.domain.GTaskCode;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import org.springframework.beans.factory.annotation.Autowired;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service(value = "GTaskCodeMigrationService")
public class GTaskCodeMigrationService {
    final String recordType = "Task Code";

    @Autowired
    GTaskCodeDAO gTaskCodeDAO;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, String moduleType, Set<String> taskCodes, List<String> businessUnitList) {
        boolean success = true;
        Set<String> filteredTaskCodes = taskCodes.stream().filter(taskCode -> !exportTracker.getTaskCodeSet().contains(taskCode)).collect(Collectors.toSet());
        if (!filteredTaskCodes.isEmpty()) {
            try {
                List<GTaskCode> gTaskCodeList = gTaskCodeDAO.getGTaskCodeList(new ArrayList<>(filteredTaskCodes), businessUnitList, null);
                for (GTaskCode gTaskCode : gTaskCodeList) {
                    resultantMigrationDTO.getgTaskCodeList().add(gTaskCode);
                    exportTracker.getTaskCodeSet().add(gTaskCode.getTaskCode());
                    filteredTaskCodes.remove(gTaskCode.getTaskCode());
                }
                for (String taskCode : filteredTaskCodes) {
                    exportTracker.logExportFailure(recordType, taskCode + ", " + moduleType, null);
                }
            }
            catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", filteredTaskCodes), ex);
                success = false;
            }
        }
        return success;
    }
}
