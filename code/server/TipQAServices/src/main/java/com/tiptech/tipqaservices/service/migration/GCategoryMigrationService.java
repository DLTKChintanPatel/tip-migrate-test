// LINT_TAG 970DB7E4B940A953671E8EF2FB877F69D01EA78D20BAB3E74F744AB9EF99FF30
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GCategoryDAO;
import com.tiptech.tipqadatamodel.domain.GCategory;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service(value = "GCategoryMigrationService")
public class GCategoryMigrationService {
    final String recordType = "Category Code";

    @Autowired
    GCategoryDAO gCategoryDAO;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, String moduleType, Set<String> categoryCodes, List<String> businessUnitList) {
        boolean success = true;
        Set<String> filteredCategoryCodes = categoryCodes.stream().filter(categoryCode -> !exportTracker.getCategoryCodeSet().contains(categoryCode)).collect(Collectors.toSet());
        if (!filteredCategoryCodes.isEmpty()) {
            try {
                List<GCategory> gCategoryList = gCategoryDAO.getGCategoryList(new ArrayList<>(filteredCategoryCodes), businessUnitList, null);
                for (GCategory gCategory : gCategoryList) {
                    resultantMigrationDTO.getgCategoryList().add(gCategory);
                    exportTracker.getCategoryCodeSet().add(gCategory.getCategory());
                    filteredCategoryCodes.remove(gCategory.getCategory());
                }
                for (String categoryCode : filteredCategoryCodes) {
                    exportTracker.logExportFailure(recordType, categoryCode + ", " + moduleType, null);
                }
            }
            catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", filteredCategoryCodes), ex);
                success = false;
            }
        }
        return success;
    }
}
