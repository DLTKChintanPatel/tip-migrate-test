// LINT_TAG 759539490E23C770F797DA68F510BF2A971FA09C49609A342CDDBB2D79618D61
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GTaskCodeDAO;
import com.tiptech.tipqadatamodel.domain.GTaskCode;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.MemoService;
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

@Service(value = "GTaskCodeMigrationService")
public class GTaskCodeMigrationService extends BaseMigrationService {
    final String recordType = "Task Code";
    final String ImportExportKeyForList = "gTaskCodeList";

    @Autowired
    GTaskCodeDAO gTaskCodeDAO;

    @Autowired
    MemoService memoService;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, String moduleType, Set<String> taskCodes, List<String> businessUnitList) {
        boolean success = true;
        Set<String> filteredTaskCodes = taskCodes.stream().filter(taskCode -> !exportTracker.getTaskCodeSet().contains(taskCode) && !StringHelper.isNullorEmpty(taskCode)).collect(Collectors.toSet());
        if (!filteredTaskCodes.isEmpty()) {
            try {
                List<GTaskCode> gTaskCodeList = gTaskCodeDAO.getGTaskCodeList(new ArrayList<>(filteredTaskCodes), businessUnitList, null);
                resultantMigrationDTO.getgTaskCodeList().addAll(gTaskCodeList);
                for (GTaskCode gTaskCode : gTaskCodeList) {
                    gTaskCode.setStringTaskPlanMtsn(memoService.getMemoTextHtml(gTaskCode.getTaskPlanMtsn(), "G", gTaskCode.getRStatus(), gTaskCode.getBusinessUnit()));
                    exportTracker.getTaskCodeSet().add(gTaskCode.getTaskCode());
                    attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, gTaskCode.getAttachGrpTaskPlan(), "G", gTaskCode.getBusinessUnit());
                    filteredTaskCodes.remove(gTaskCode.getTaskCode());
                    exportTracker.logExportSuccess(recordType, gTaskCode.getTaskCode() + ", " + moduleType);
                }
                for (String taskCode : filteredTaskCodes) {
                    exportTracker.logNotFound(recordType, taskCode + ", " + moduleType);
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
            existingTaskCodeMap = ListUtils.listToMap(existingTaskCodeList, GTaskCode::getTaskCode);
        }
        return existingTaskCodeMap;
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getgTaskCodeList())
                && !resultantMigrationDTO.getgTaskCodeList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                Map<String, GTaskCode> existingTaskCodeMap = getExistingTaskCodeMap(resultantMigrationDTO.getgTaskCodeList(), businessUnitList);

                for (GTaskCode gTaskCode : resultantMigrationDTO.getgTaskCodeList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingTaskCodeMap.get(gTaskCode.getTaskCode()) != null, importTracker);
                    RecordAndStatus<GTaskCode> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getgTaskCodeMap(), gTaskCode.getTaskCode(), gTaskCode);
                    if (!isNull(operationType)) {
                        try {
                            String srcBusinessUnit = gTaskCode.getBusinessUnit();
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

                            gTaskCode.setAttachGrpTaskPlan(attachmentMigrationService.importAttachmentGrp(
                                    importTracker,
                                    gTaskCode.getAttachGrpTaskPlan(),
                                    "G",
                                    srcBusinessUnit,
                                    gTaskCode.getBusinessUnit()));

                            gTaskCodeDAO.saveOrUpdate(gTaskCode);
                            importTracker.logSaveSuccessful(recordType, gTaskCode.getTaskCode(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, gTaskCode.getTaskCode(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, gTaskCode.getTaskCode());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }
}
