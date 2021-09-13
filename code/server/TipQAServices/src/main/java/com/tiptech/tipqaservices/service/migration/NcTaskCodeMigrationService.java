// LINT_TAG BD0D5BF376B9B2D1493FDFD6C766119C3D98046EC7B90B5C038CEE8D4D63C70
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.NonconformanceGeneralDAO;
import com.tiptech.tipqadatamodel.domain.NcTaskCode;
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

import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "NcTaskCodeMigrationService")
public class NcTaskCodeMigrationService extends BaseMigrationService {
    final String recordType = "NC Task Code";
    final String ImportExportKeyForList = "ncTaskCodeList";

    @Autowired
    NonconformanceGeneralDAO nonconformanceGeneralDAO;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    @Autowired
    MemoService memoService;

    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    @Autowired
    GInspSkillLevelMigrationService gInspSkillLevelMigrationService;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> taskCodes, List<String> businessUnitList) throws SQLException {
        Set<String> newTaskCodes = taskCodes.stream().filter(taskCode -> !exportTracker.getNcTaskCodeSet().contains(taskCode) && !StringHelper.isNullorEmpty(taskCode)).collect(Collectors.toSet());
        if (!newTaskCodes.isEmpty()) {
            try {
                Set<String> skillLevels = new HashSet<>();
                List<NcTaskCode> ncTaskCodeList = nonconformanceGeneralDAO.getNcTaskCodeList(new ArrayList<>(newTaskCodes), businessUnitList);
                exportTracker.getNcTaskCodeSet().addAll(newTaskCodes);
                for (NcTaskCode taskCode : ncTaskCodeList) {
                    taskCode.setTaskPlanMtsnText(memoService.getMemoTextHtml(taskCode.getTaskPlanMtsn(), "NC", "A", taskCode.getBusinessUnit()));
                    attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, taskCode.getAttachGrpTaskPlan(), "NC", taskCode.getBusinessUnit());
                    skillLevels.add(taskCode.getSkillLevel());
                    resultantMigrationDTO.getNcTaskCodeList().add(taskCode);
                    newTaskCodes.remove(taskCode.getTaskCode());
                    exportTracker.logExportSuccess(recordType, taskCode.getTaskCode());
                }
                gInspSkillLevelMigrationService.exportBatch(resultantMigrationDTO, exportTracker, skillLevels, businessUnitList);
                for (String taskCode : newTaskCodes) {
                    exportTracker.logNotFound(recordType, taskCode);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", newTaskCodes), ex);
                throw ex;
            }
        }
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getNcTaskCodeList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                Map<String, NcTaskCode> existingTaskCodeMap = getExistingNcTaskCodeMap(resultantMigrationDTO.getNcTaskCodeList(), businessUnitList);
                gInspSkillLevelMigrationService.importBatch(importTracker, resultantMigrationDTO);

                for (NcTaskCode ncTaskCode : resultantMigrationDTO.getNcTaskCodeList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingTaskCodeMap.get(ncTaskCode.getTaskCode()) != null, importTracker);
                    RecordAndStatus<NcTaskCode> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getNcTaskCodeMap(), ncTaskCode.getTaskCode(), ncTaskCode);
                    if (!isNull(operationType)) {
                        try {
                            importNcTaskCode(ncTaskCode, currentDate, importTracker, operationType, existingTaskCodeMap);
                            importTracker.logSaveSuccessful(recordType, ncTaskCode.getTaskCode(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, ncTaskCode.getTaskCode(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, ncTaskCode.getTaskCode());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private Map<String, NcTaskCode> getExistingNcTaskCodeMap(List<NcTaskCode> taskCodeList, List<String> businessUnitList) {
        List<NcTaskCode> existingList = nonconformanceGeneralDAO.getNcTaskCodeList(
                taskCodeList.stream().map(NcTaskCode::getTaskCode).collect(Collectors.toList()),
                businessUnitList
        );
        Map<String, NcTaskCode> existingMap = new HashMap<>();
        if (!isNull(existingList)) {
            existingMap = ListUtils.listToMap(existingList, NcTaskCode::getTaskCode);
        }
        return existingMap;
    }

    private void importNcTaskCode(NcTaskCode ncTaskCode, Date currentDate, ImportTracker importTracker,
                                  ImportTracker.OPERATION_TYPE operationType, Map<String, NcTaskCode> existingTaskCodeMap) throws IOException {

        String srcBusinessUnit = ncTaskCode.getBusinessUnit();
        ncTaskCode.setDateRevised(currentDate);
        ncTaskCode.setRevisedBy(userInfo.getLoginId());
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            NcTaskCode previousRecord = existingTaskCodeMap.get(ncTaskCode.getTaskCode());
            ncTaskCode.setNcTaskCodePk(previousRecord.getNcTaskCodePk());
            ncTaskCode.setBusinessUnit(previousRecord.getBusinessUnit());
        } else {
            ncTaskCode.setNcTaskCodePk(0);
            ncTaskCode.setBusinessUnit(userInfo.getBusinessUnit());
        }

        ncTaskCode.setTaskPlanMtsn(memoService.saveMemoHtml(
                "NC",
                ncTaskCode.getBusinessUnit(),
                ncTaskCode.getTaskPlanMtsnText(),
                ncTaskCode.getTaskPlanMtsn()));

        ncTaskCode.setAttachGrpTaskPlan(attachmentMigrationService.importAttachmentGrp(
                importTracker,
                ncTaskCode.getAttachGrpTaskPlan(),
                "NC",
                srcBusinessUnit,
                ncTaskCode.getBusinessUnit()));

        nonconformanceGeneralDAO.saveOrUpdate(ncTaskCode);
    }
}
