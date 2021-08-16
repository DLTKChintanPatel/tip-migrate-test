package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.ChSourceDAO;
import com.tiptech.tipqadatamodel.domain.ChSource;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service(value = "ChSourceMigrationService")
public class ChSourceMigrationService {
    final String ImportExportKeyForList = "chSourceList";
    final String recordType = "CH Source";

    @Autowired
    ChSourceDAO chSourceDAO;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker resultantExportSet, ExportTracker exportTracker, String moduleType, Set<String> chSourceCodeList, List<String> businessUnitList) {
        boolean success = true;
        chSourceCodeList = chSourceCodeList.stream().filter(chSourceCode -> !resultantExportSet.getChSourceCodeSet().contains(chSourceCode)).collect(Collectors.toSet());
        if(!chSourceCodeList.isEmpty()) {
            try {
                List<ChSource> chSourceObjList = chSourceDAO.getChSourceCodeList(new ArrayList<>(chSourceCodeList), businessUnitList);

                for (ChSource chSource : chSourceObjList) {
                    resultantMigrationDTO.getChSourceCodeList().add(chSource);
                    resultantExportSet.getChSourceCodeSet().add(chSource.getSourceCode());
                    chSourceCodeList.remove(chSource);
                }

                for (String chSource : chSourceCodeList) {
                    exportTracker.logExportFailure(recordType, chSource + ", " + moduleType, null);
                }
            } catch (Exception ex) {
                success = false;
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", chSourceCodeList), ex);
            }
        }
        return success;
    }
}
