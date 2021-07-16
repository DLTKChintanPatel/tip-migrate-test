// LINT_TAG 8B1C9B23D39CE710D86350496C88331FED11B3FF438037A906AB29FCF8A080B8
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GApprGroupsToLoginRelDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service(value = "ApprovalGroupMigrationService")
public class ApprovalGroupMigrationService {
    @Autowired
    GApprovalGroupsDAO gApprovalGroupsDAO;

    @Autowired
    GApprGroupsToLoginRelDAO gApprGroupsToLoginRelDAO;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                      List<String> apprGrps, List<String> businessUnitList) {
        boolean isSuccess = true;
        if (apprGrps.isEmpty()) {
            return isSuccess;
        }

        List<String> newApprGrps = apprGrps.stream()
                .filter(item -> !exportTracker.getApprovalGroupSet().contains(item))
                .collect(Collectors.toList());

        exportTracker.getApprovalGroupSet().addAll(newApprGrps);
        try {
            List<GApprGroups> apprGroupsList = gApprovalGroupsDAO.getApprovalGroupsList(newApprGrps, businessUnitList);
            List<GApprGroupsToLoginRel> apprGroupsToLoginRels = gApprovalGroupsDAO.getApprovalGroupToLoginRelList(newApprGrps, businessUnitList);
            resultantMigrationDTO.setApprGroupList(apprGroupsList);
            resultantMigrationDTO.setApprGroupsToLoginRelList(apprGroupsToLoginRels);
        } catch (Exception ex) {
            ex.printStackTrace();
            isSuccess = false;
        }
        return isSuccess;
    }
}
