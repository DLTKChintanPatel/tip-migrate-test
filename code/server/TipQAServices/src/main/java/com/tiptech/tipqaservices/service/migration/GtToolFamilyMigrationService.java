// LINT_TAG A0EF0BB2E4F941C08CA279E428255A3E1D128E613DA78C95B367117376DC987
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GtToolFamilyDAO;
import com.tiptech.tipqadatamodel.domain.GtToolFamily;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service(value = "GtToolFamilyMigrationService")
public class GtToolFamilyMigrationService {
    final String recordType = "GT Asset/Tool Family";
    
    @Autowired
    GtToolFamilyDAO gtToolFamilyDAO;
    
    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> toolFamily, List<String> businessUnitList) {
        boolean success = true;
        Set<String> filteredToolFamily = toolFamily.stream().filter(tool -> !exportTracker.getGtToolFamilySet().contains(tool)).collect(Collectors.toSet());
        if (!filteredToolFamily.isEmpty()) {
            try {
                List<GtToolFamily> gtToolFamilyList = gtToolFamilyDAO.getGtToolFamilyList(new ArrayList<>(filteredToolFamily), businessUnitList, null);
                for (GtToolFamily gtToolFamily : gtToolFamilyList) {
                    resultantMigrationDTO.getGtToolFamilyList().add(gtToolFamily);
                    exportTracker.getGtToolFamilySet().add(gtToolFamily.getToolFamily());
                    filteredToolFamily.remove(gtToolFamily.getToolFamily());
                }
                for (String tool : filteredToolFamily) {
                    exportTracker.logExportFailure(recordType, tool + ", GT", null);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(GT)", String.join(", ", filteredToolFamily), ex);
                success = false;
            }
        }
        return success;
    }
}
