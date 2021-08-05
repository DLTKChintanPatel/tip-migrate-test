package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GSamplePlanDAO;
import com.tiptech.tipqadatamodel.domain.GSamplePlans;
import com.tiptech.tipqadatamodel.domain.GSamplePlansExt;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.GSamplePlanMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@Service(value = "GSamplePlanMigrationService")
public class GSamplePlanMigrationService {
    final String ImportExportKeyForList = "gSamplePlanList";
    final String recordType = "Sample Plan";

    @Autowired
    GSamplePlanDAO gSamplePlanDAO;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker resultantExportSet, ExportTracker exportTracker, String moduleType, Set<String> samplePlanList, List<String> businessUnitList) {
        boolean success = true;
        samplePlanList = samplePlanList.stream().filter(samplePlan -> !resultantExportSet.getgSamplePlanSet().contains(samplePlan)).collect(Collectors.toSet());
        if(!samplePlanList.isEmpty()) {
            try {
                List<GSamplePlans> gSamplePlanObjList = gSamplePlanDAO.getSamplePlanList(new ArrayList<>(samplePlanList), businessUnitList);

                List<Long> samplePlanPkList = gSamplePlanObjList.stream().map(samplePlan -> samplePlan.getGSamplePlansPk()).collect(Collectors.toList());

                List<GSamplePlansExt> gSampleLevelExtObjList = gSamplePlanDAO.getSamplePlanExtListByPkList(samplePlanPkList, businessUnitList);
                Map<Long, GSamplePlansExt> extMapper = new HashMap<>();
                for (GSamplePlansExt samplePlanExt : gSampleLevelExtObjList) {
                    extMapper.put(samplePlanExt.getGSamplePlansPk(), samplePlanExt);
                }

                for (GSamplePlans samplePlans : gSamplePlanObjList) {
                    GSamplePlanMigrationDTO gSamplePlanObj = new GSamplePlanMigrationDTO();
                    gSamplePlanObj.setgSamplePlans(samplePlans);
                    gSamplePlanObj.setgSamplePlansExt(extMapper.get(samplePlans.getGSamplePlansPk()));

                    resultantMigrationDTO.getgSamplePlanList().add(gSamplePlanObj);
                    resultantExportSet.getgSamplePlanSet().add(samplePlans.getPlanCode());
                    samplePlanList.remove(samplePlans.getPlanCode());
                }

                for (String samplePlan : samplePlanList) {
                    exportTracker.logExportFailure(recordType, samplePlan + ", " + moduleType, null);
                }
            } catch (Exception ex) {
                success = false;
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", samplePlanList), ex);
            }
        }
        return success;
    }
}
