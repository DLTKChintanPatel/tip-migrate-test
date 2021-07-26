// LINT_TAG D6917F002859606C1C6C81215590076AED7E50B28CB0D2D7E39FE34A439C7F19
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GApprGroupsToLoginRelDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.function.Function;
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
        if (apprGrps.isEmpty()) {
            return isSuccess;
        }

        Set<String> newApprGrps = apprGrps.stream()
                .filter(item -> !exportTracker.getApprovalGroupSet().contains(item))
                .collect(Collectors.toSet());

        try {
            List<GApprGroups> apprGroupsList = gApprovalGroupsDAO.getApprovalGroupsList(new ArrayList<>(newApprGrps), businessUnitList);
            List<GApprGroupsToLoginRel> apprGroupsToLoginRels = gApprovalGroupsDAO.getApprovalGroupToLoginRelList(new ArrayList<>(newApprGrps), businessUnitList);
            resultantMigrationDTO.setApprGroupsToLoginRelList(apprGroupsToLoginRels);
            for (GApprGroups gApprGroups : apprGroupsList) {
                resultantMigrationDTO.getApprGroupList().add(gApprGroups);
                exportTracker.getApprovalGroupSet().remove(gApprGroups.getApprovalGroup());
                newApprGrps.remove(gApprGroups.getApprovalGroup());
                exportTracker.logExportSuccess(recordType, gApprGroups.getApprovalGroup());
            }
            for (String approvalGroup : newApprGrps) {
                exportTracker.logExportFailure(recordType, approvalGroup, null);
            }
        } catch (Exception ex) {
            exportTracker.logExportFailure(recordType, String.join(", ", newApprGrps), ex);
            isSuccess = false;
        }
        return isSuccess;
    }

    private Map<String, GApprGroups> getExistingApprGroupMap(List<GApprGroups> gApprGroupsList, List<String> businessUnitList) {
        List<String> apprGroups = gApprGroupsList.stream().map(GApprGroups::getApprovalGroup).collect(Collectors.toList());
        List<GApprGroups> existingApprGroups = gApprovalGroupsDAO.getApprovalGroupsList(apprGroups, businessUnitList);
        Map<String, GApprGroups> existingApprGroupMap = new HashMap<>();
        if (!isNull(existingApprGroups)) {
            existingApprGroupMap = existingApprGroups.stream().collect(Collectors.toMap(GApprGroups::getApprovalGroup, Function.identity()));
        }
        return existingApprGroupMap;
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getApprGroupList())
                && !resultantMigrationDTO.getApprGroupList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            Date currentDate = dateUtils.getCurrentDBDate();
            Map<String, GApprGroups> existingApprGroups = getExistingApprGroupMap(resultantMigrationDTO.getApprGroupList(), businessUnitList);
            for (GApprGroups gApprGroups : resultantMigrationDTO.getApprGroupList()) {
                ImportTracker.OPERATION_TYPE operationType = getOperationType(existingApprGroups.get(gApprGroups.getApprovalGroup()) != null, importTracker);
                if (!isNull(operationType)) {
                    try {
                        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                            GApprGroups previousRecord = existingApprGroups.get(gApprGroups.getApprovalGroup());
                            gApprGroups.setGApprGroupsPk(previousRecord.getGApprGroupsPk());
                            gApprGroups.setBusinessUnit(previousRecord.getBusinessUnit());
                            // Delete existing Approval Group to Login ID relations when overwriting
                            gApprGroupsToLoginRelDAO.deleteGApprGroupsToLoginRels(previousRecord.getApprovalGroup(), previousRecord.getBusinessUnit());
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
                            groupsToLoginRel.setGApprGroupsToLoginRelPk(0);
                            groupsToLoginRel.setDateModified(currentDate);
                            groupsToLoginRel.setWhoModified(userInfo.getLoginId());
                            groupsToLoginRel.setBusinessUnit(gApprGroups.getBusinessUnit());
                            gApprGroupsToLoginRelDAO.saveOrUpdate(groupsToLoginRel);
                        }

                        importTracker.logSaveSuccessful(recordType, gApprGroups.getApprovalGroup(), operationType);

                    } catch (Exception ex) {
                        importTracker.logException(recordType, gApprGroups.getApprovalGroup(), operationType, ex);
                    }
                }
            }
        }
    }
}
