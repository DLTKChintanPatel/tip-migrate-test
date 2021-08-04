package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GAqlSampleDAO;
import com.tiptech.tipqadatamodel.domain.GAqlSample;
import com.tiptech.tipqadatamodel.domain.GAqlSampleExt;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.GAqlSampleMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service(value = "GAqlSampleMigrationService")
public class GAqlSampleMigrationService {
    final String ImportExportKeyForList = "gAqlSampleList";
    final String recordType = "AQL Sample";

    @Autowired
    GAqlSampleDAO gAqlSampleDAO;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker resultantExportSet, ExportTracker exportTracker, String moduleType, String planCode, List<String> businessUnitList) {
        boolean success = true;
        if(!resultantExportSet.getgAqlSampleSet().contains(planCode)) {
            try {
                List<GAqlSample> gAqlSampleObjList = gAqlSampleDAO.getAQLListByPlanCodeWithAQL(businessUnitList, planCode);

                List<Long> aqlSamplePkList = gAqlSampleObjList.stream().map(aqlSample -> aqlSample.getgAqlSamplePk()).collect(Collectors.toList());

                List<GAqlSampleExt> gAqlSampleExtObjList = gAqlSampleDAO.getGAqlSampleExtListByPkList(aqlSamplePkList, businessUnitList);
                Map<Long, GAqlSampleExt> extMapper = new HashMap<>();
                for (GAqlSampleExt aqlSampleExt : gAqlSampleExtObjList) {
                    extMapper.put(aqlSampleExt.getgAqlSamplePk(), aqlSampleExt);
                }

                List<GAqlSampleMigrationDTO> aqlSampleDTOList = new ArrayList<>();
                for (GAqlSample aqlSample : gAqlSampleObjList) {
                    GAqlSampleMigrationDTO gAqlSampleObj = new GAqlSampleMigrationDTO();
                    gAqlSampleObj.setgAqlSample(aqlSample);
                    gAqlSampleObj.setgAqlSampleExt(extMapper.get(aqlSample.getgAqlSamplePk()));
                    aqlSampleDTOList.add(gAqlSampleObj);
                }

                resultantMigrationDTO.getgAqlSampleList().addAll(aqlSampleDTOList);
                resultantExportSet.getgAqlSampleSet().add(planCode);
            } catch (Exception ex) {
                success = false;
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", planCode, ex);
            }
        }
        return success;
    }
}