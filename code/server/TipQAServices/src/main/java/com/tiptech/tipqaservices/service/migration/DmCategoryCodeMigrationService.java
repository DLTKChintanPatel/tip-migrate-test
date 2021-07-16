// LINT_TAG 8B1C9B23D39CE710D86350496C88331FED11B3FF438037A906AB29FCF8A080B9
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.DMCategoryDAO;
import com.tiptech.tipqadatamodel.domain.DmCatToAprovals;
import com.tiptech.tipqadatamodel.domain.DmCategory;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service(value = "DmCategoryCodeMigrationService")
public class DmCategoryCodeMigrationService {
    @Autowired
    DMCategoryDAO dmCategoryDAO;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                 List<String> dmCategoryCodes, List<String> businessUnitList) {
        boolean isSuccess = true;
        if (dmCategoryCodes.isEmpty()) {
            return isSuccess;
        }

        List<String> newDmCategoryCodes = dmCategoryCodes.stream()
                .filter(item -> !exportTracker.getDmCategoryCodeSet().contains(item))
                .collect(Collectors.toList());

        exportTracker.getApprovalGroupSet().addAll(newDmCategoryCodes);
        try {
            List<DmCategory> dmCategoryList = dmCategoryDAO.getDMCategoryList(newDmCategoryCodes, businessUnitList);
            List<DmCatToAprovals> dmCatToApprovalsList = dmCategoryDAO.getDmCatToApprovals(newDmCategoryCodes, businessUnitList);
            resultantMigrationDTO.setDmCategoryList(dmCategoryList);
            resultantMigrationDTO.setDmCatToApprovalsList(dmCatToApprovalsList);

            addApprovalKeysFromDmCatToApprovals(dmCatToApprovalsList, exportTracker);
        } catch (Exception ex) {
            ex.printStackTrace();
            isSuccess = false;
        }
        return  isSuccess;
    }

    private void addApprovalKeysFromDmCatToApprovals(List<DmCatToAprovals> dmCatToApprovalsList, ExportTracker resultantExportSet) {
        if(dmCatToApprovalsList.isEmpty())
        {
            return;
        }
        List<String> approvalKeys = dmCatToApprovalsList.stream()
                .map(item -> item.getApprovalGroup())
                .collect(Collectors.toList());

        resultantExportSet.getApprovalGroupSet().addAll(approvalKeys);
    }

}
