package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GSampleLevelsDAO;
import com.tiptech.tipqadatamodel.domain.GSampleLevels;
import com.tiptech.tipqadatamodel.domain.GSampleLevelsExt;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.GSampleLevelMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@Service(value = "GSampleLevelMigrationService")
public class GSampleLevelMigrationService {
    final String ImportExportKeyForList = "gSampleLevelList";
    final String recordType = "Sample Level";

    @Autowired
    GSampleLevelsDAO gSampleLevelsDAO;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker resultantExportSet, ExportTracker exportTracker, String moduleType, Set<String> sampleLevelList, List<String> businessUnitList) {
        boolean success = true;
        sampleLevelList = sampleLevelList.stream().filter(sampleLevel -> !resultantExportSet.getgSampleLevelSet().contains(sampleLevel)).collect(Collectors.toSet());
        if(!sampleLevelList.isEmpty()) {
            try {
                List<GSampleLevels> gSampleLevelObjList = gSampleLevelsDAO.getGSampleLevelList(new ArrayList<>(sampleLevelList), businessUnitList);

                List<Long> sampleLevelPkList = gSampleLevelObjList.stream().map(sampleLevel -> sampleLevel.getGSampleLevelsPk()).collect(Collectors.toList());

                List<GSampleLevelsExt> gSampleLevelExtObjList = gSampleLevelsDAO.getGSampleLevelExtListByPkList(sampleLevelPkList, businessUnitList);
                Map<Long, GSampleLevelsExt> extMapper = new HashMap<>();
                for (GSampleLevelsExt sampleLevelsExt : gSampleLevelExtObjList) {
                    extMapper.put(sampleLevelsExt.getGSampleLevelsPk(), sampleLevelsExt);
                }

                for (GSampleLevels sampleLevels : gSampleLevelObjList) {
                    GSampleLevelMigrationDTO gSampleLevelObj = new GSampleLevelMigrationDTO();
                    gSampleLevelObj.setgSampleLevel(sampleLevels);
                    gSampleLevelObj.setgSampleLevelExt(extMapper.get(sampleLevels.getGSampleLevelsPk()));

                    resultantMigrationDTO.getgSampleLevelList().add(gSampleLevelObj);
                    resultantExportSet.getgSampleLevelSet().add(sampleLevels.getInspectionLevel());
                    sampleLevelList.remove(sampleLevels.getInspectionLevel());
                }

                for (String sampleLevel : sampleLevelList) {
                    exportTracker.logExportFailure(recordType, sampleLevel + ", " + moduleType, null);
                }
            } catch (Exception ex) {
                success = false;
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", sampleLevelList), ex);
            }
        }
        return success;
    }
}
