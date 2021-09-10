// LINT_TAG C909E274BB9404CB009BB1B6EF6E7420635F99248C93D99593E9FC83560BB4B7
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GApprGroupsToLoginRelDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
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

@Service(value = "ApprovalGroupMigrationService")
public class ApprovalGroupMigrationService extends BaseMigrationService {
    final String recordType = "Approval Groups";
    final String ImportExportKeyForList = "apprGroupList";

    @Autowired
    private GApprovalGroupsDAO gApprovalGroupsDAO;

    @Autowired
    private GApprGroupsToLoginRelDAO gApprGroupsToLoginRelDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                      List<String> apprGrps, List<String> businessUnitList) {
        boolean isSuccess = true;
        Set<String> newApprGrps = apprGrps.stream()
                .filter(item -> TipUtils.isApprovalGroup(item) && !exportTracker.getApprovalGroupSet().contains(item) && !StringHelper.isNullorEmpty(item))
                .collect(Collectors.toSet());

        if (!newApprGrps.isEmpty()) {
            try {
                exportTracker.getApprovalGroupSet().addAll(newApprGrps);
                List<GApprGroups> apprGroupsList = gApprovalGroupsDAO.getApprovalGroupsList(new ArrayList<>(newApprGrps), businessUnitList);
                List<GApprGroupsToLoginRel> apprGroupsToLoginRels = gApprovalGroupsDAO.getApprovalGroupToLoginRelList(new ArrayList<>(newApprGrps), businessUnitList);
                resultantMigrationDTO.getApprGroupsToLoginRelList().addAll(apprGroupsToLoginRels);
                for (GApprGroups gApprGroups : apprGroupsList) {
                    resultantMigrationDTO.getApprGroupList().add(gApprGroups);
                    newApprGrps.remove(gApprGroups.getApprovalGroup());
                    exportTracker.logExportSuccess(recordType, gApprGroups.getApprovalGroup());
                }
                for (String approvalGroup : newApprGrps) {
                    exportTracker.logNotFound(recordType, approvalGroup);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", newApprGrps), ex);
                throw ex;
            }
        }
        return isSuccess;
    }

    private Map<String, GApprGroups> getExistingApprGroupMap(List<GApprGroups> gApprGroupsList, List<String> businessUnitList) {
        List<String> apprGroups = gApprGroupsList.stream().map(GApprGroups::getApprovalGroup).collect(Collectors.toList());
        List<GApprGroups> existingApprGroups = gApprovalGroupsDAO.getApprovalGroupsList(apprGroups, businessUnitList);
        Map<String, GApprGroups> existingApprGroupMap = new HashMap<>();
        if (!isNull(existingApprGroups)) {
            existingApprGroupMap = ListUtils.listToMap(existingApprGroups, GApprGroups::getApprovalGroup);
        }
        return existingApprGroupMap;
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getApprGroupList())
                && !resultantMigrationDTO.getApprGroupList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                Map<String, GApprGroups> existingApprGroups = getExistingApprGroupMap(resultantMigrationDTO.getApprGroupList(), businessUnitList);
                for (GApprGroups gApprGroups : resultantMigrationDTO.getApprGroupList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingApprGroups.get(gApprGroups.getApprovalGroup()) != null, importTracker);
                    RecordAndStatus<GApprGroups> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getApprovalGroupsMap(), gApprGroups.getApprovalGroup(), gApprGroups);
                    if (!isNull(operationType)) {
                        try {
                            importTracker.logProcessing(recordType, gApprGroups.getApprovalGroup());
                            String loginRelationLabel = "Approval To Login Relation";
                            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                                GApprGroups previousRecord = existingApprGroups.get(gApprGroups.getApprovalGroup());
                                gApprGroups.setGApprGroupsPk(previousRecord.getGApprGroupsPk());
                                gApprGroups.setBusinessUnit(previousRecord.getBusinessUnit());
                                // Delete existing Approval Group to Login ID relations when overwriting
                                try {
                                    gApprGroupsToLoginRelDAO.deleteGApprGroupsToLoginRels(previousRecord.getApprovalGroup(), previousRecord.getBusinessUnit());
                                    importTracker.logSaveSuccessful("Existing" + loginRelationLabel + "s", null, ImportTracker.OPERATION_TYPE.DELETE, true);
                                } catch (Exception ex) {
                                    importTracker.logException("Existing" + loginRelationLabel + "s", null, ImportTracker.OPERATION_TYPE.DELETE, ex);
                                }
                            } else {
                                gApprGroups.setGApprGroupsPk(0);
                                gApprGroups.setBusinessUnit(userInfo.getBusinessUnit());
                            }
                            gApprovalGroupsDAO.saveOrUpdate(gApprGroups);

                            // Save Approval Group To Login ID relations
                            List<GApprGroupsToLoginRel> groupsToLoginRels = resultantMigrationDTO.getApprGroupsToLoginRelList().stream().
                                    filter(x -> x.getApprovalGroup().equals(gApprGroups.getApprovalGroup())).
                                    collect(Collectors.toList());

                            for (GApprGroupsToLoginRel groupsToLoginRel : groupsToLoginRels) {
                                try {
                                    if (validateApprovalGroupOrLoginId(importTracker.getRecordMapForImport().getApprovalGroupsMap(), groupsToLoginRel.getLoginid(), importTracker) != null) {
                                        groupsToLoginRel.setGApprGroupsToLoginRelPk(0);
                                        groupsToLoginRel.setDateModified(currentDate);
                                        groupsToLoginRel.setWhoModified(userInfo.getLoginId());
                                        groupsToLoginRel.setBusinessUnit(gApprGroups.getBusinessUnit());
                                        gApprGroupsToLoginRelDAO.saveOrUpdate(groupsToLoginRel);
                                        importTracker.logSaveSuccessful(loginRelationLabel, groupsToLoginRel.getLoginid(), ImportTracker.OPERATION_TYPE.INSERT);
                                    } else {
                                        importTracker.logSkipRecord(loginRelationLabel, groupsToLoginRel.getLoginid(), "Approval Group or Login Id");
                                    }
                                } catch (Exception ex) {
                                    importTracker.logException(loginRelationLabel, groupsToLoginRel.getLoginid(), ImportTracker.OPERATION_TYPE.INSERT, ex);
                                }
                            }
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                            importTracker.logSaveSuccessful(recordType, gApprGroups.getApprovalGroup(), operationType);

                        } catch (Exception ex) {
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                            importTracker.logException(recordType, gApprGroups.getApprovalGroup(), operationType, ex);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, gApprGroups.getApprovalGroup());
                        recordAndStatus.setRecord(existingApprGroups.get(gApprGroups.getApprovalGroup()));
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }
}
