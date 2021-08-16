package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GAutoLevelDAO;
import com.tiptech.tipqadatamodel.domain.GAutoLevel;
import com.tiptech.tipqadatamodel.domain.GAutoLevelExt;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.GAutoLevelMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@Service(value = "GAutoLevelMigrationService")
public class GAutoLevelMigrationService {
    final String ImportExportKeyForList = "gAutoLevelList";
    final String recordType = "Auto Level";

    @Autowired
    GAutoLevelDAO gAutoLevelDAO;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker resultantExportSet, ExportTracker exportTracker, String moduleType, Set<String> autoLevelList, List<String> businessUnitList) {
        boolean success = true;
        autoLevelList = autoLevelList.stream().filter(autoLevel -> !resultantExportSet.getgAutoLevelSet().contains(autoLevel)).collect(Collectors.toSet());
        if(!autoLevelList.isEmpty()) {
            try {
                List<GAutoLevel> gAutoLevelObjList = gAutoLevelDAO.getAutoLevelList(new ArrayList<>(autoLevelList), businessUnitList);

                List<Long> autoLevelPkList = gAutoLevelObjList.stream().map(autoLevel -> autoLevel.getGAutoLevelPk()).collect(Collectors.toList());

                List<GAutoLevelExt> gAutoLevelExtObjList = gAutoLevelDAO.getAutoLevelExtListByPkList(autoLevelPkList, businessUnitList);
                Map<Long, GAutoLevelExt> extMapper = new HashMap<>();
                for (GAutoLevelExt autoLevelExt : gAutoLevelExtObjList) {
                    extMapper.put(autoLevelExt.getGAutoLevelPk(), autoLevelExt);
                }

                for (GAutoLevel autoLevel : gAutoLevelObjList) {
                    GAutoLevelMigrationDTO gAutoLevelObj = new GAutoLevelMigrationDTO();
                    gAutoLevelObj.setgAutoLevel(autoLevel);
                    gAutoLevelObj.setgAutoLevelExt(extMapper.get(autoLevel.getGAutoLevelPk()));

                    resultantMigrationDTO.getgAutoLevelList().add(gAutoLevelObj);
                    resultantExportSet.getgAutoLevelSet().add(autoLevel.getAutoLevel());
                    autoLevelList.remove(autoLevel.getAutoLevel());
                }

                for (String autoLevel : autoLevelList) {
                    exportTracker.logExportFailure(recordType, autoLevel + ", " + moduleType, null);
                }
            } catch (Exception ex) {
                success = false;
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", autoLevelList), ex);
            }
        }
        return success;
    }
}
